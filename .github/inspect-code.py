import os
import re
from typing import List, Tuple, Dict, Union, Pattern

directories: List[str] = ["apps/api-core/src/", "libs/backend/modules"]

strings: List[str] = [
    "@backend/modules",
    "@backend/shared/application",
    "@backend/shared/config",
    "@backend/shared/contracts",
    "@backend/shared/database",
    "@backend/shared/entity",
    "@backend/shared/errors",
    "@backend/shared/value-objects",
]

regularExpression: str = (
    r"(?:\/[a-zA-Z-]+\/[a-zA-Z-]+\.(?:factory|repository|interface|use-case|vo|entity|error|service|adapter|middleware))"
    r"|(?:test\.only)"
    r"|(?:test\.skip)"
)

valueObjectRegex: str = r"\b[A-Za-z_][A-Za-z0-9_]*\.create\("

voErrorRegex: Pattern = re.compile(r"\bValueObjectValueInvalidError\b")


def searchFiles(
    directories: List[str],
    strings: List[str],
    regularExpression: str,
) -> Dict[str, List[Tuple[str, Union[List[str], str]]]]:
    foundFilesRegex: List[Tuple[str, List[str]]] = []
    foundFilesStrings: List[Tuple[str, str]] = []
    foundValueObjects: List[Tuple[str, List[str]]] = []

    regex: Pattern = re.compile(regularExpression)
    voRegex: Pattern = re.compile(valueObjectRegex)

    for directory in directories:
        for root, _, files in os.walk(directory):
            for file in files:
                if file == "index.ts":
                    continue

                full_path = os.path.join(root, file)
                if not os.path.isfile(full_path):
                    continue

                with open(full_path, "r", encoding="utf8", errors="ignore") as f:
                    content = f.read()

                for pkg in strings:
                    if content.count(pkg) > 1:
                        foundFilesStrings.append((full_path, pkg))

                matches = [m.group(0) for m in regex.finditer(content)]
                if matches:
                    foundFilesRegex.append((full_path, matches))

                if file.endswith("controller.ts"):
                    voMatches = [m.group(0) for m in voRegex.finditer(content)]
                    if voMatches and not voErrorRegex.search(content):
                        foundValueObjects.append((full_path, voMatches))

    return {
        "foundFilesRegex": foundFilesRegex,
        "foundFilesStrings": foundFilesStrings,
        "foundValueObjects": foundValueObjects,
    }


def printFoundFilesStrings(foundFilesStrings: List[Tuple[str, str]]):
    output: Dict[str, List[str]] = {}
    for file, package in foundFilesStrings:
        output.setdefault(file, []).append(package)

    if output:
        print("\n" + "-" * 100 + "\n")
        for file, packages in output.items():
            print(f"🎯 \033[91m{file}\033[0m")
            for package in packages:
                print(f"👉 \033[33m{package}\033[0m")
            print()
        print("👆👆👆👆 Os problemas identificados foram listados acima 👆👆👆👆\n")
        print("🔴 Possíveis problemas:")
        for string in strings:
            print(f"👉 Pode ter importações duplicadas usando {string}")


def printFoundFilesRegex(foundFilesRegex: List[Tuple[str, List[str]]]):
    if foundFilesRegex:
        print("\n" + "-" * 100 + "\n")
        for file_path, matches in foundFilesRegex:
            print(f"🎯 \033[91m{file_path}\033[0m")
            for m in matches:
                print(f"👉 \033[33m{m}\033[0m")
            print()
        print("👆👆👆👆 Os problemas identificados foram listados acima 👆👆👆👆\n")
        print("🔴 Possíveis problemas:")
        print("- Você pode não ter importado os arquivos usando o index")
        print("- Você pode ter deixado test.skip em algum dos arquivos")
        print("- Você pode ter deixado test.only em algum dos arquivos")


def printFoundValueObjectsRegex(foundValueObjects: List[Tuple[str, List[str]]]):
    if foundValueObjects:
        print("\n" + "-" * 100 + "\n")
        for file, vos in foundValueObjects:
            print(f"🎯 \033[91m{file}\033[0m")
            for vo in vos:
                pretty = vo[:-1] if vo.endswith("(") else vo
                print(f"👉 \033[33m{pretty}\033[0m")
            print()
        print("👆👆👆👆 Os problemas identificados foram listados acima 👆👆👆👆\n")
        print("🔴 Possíveis problemas:")
        print("- O erro do value object não foi incluído no tipo de saída")


def main():
    result = searchFiles(directories, strings, regularExpression)
    print("result", result)

    if result["foundFilesStrings"]:
        printFoundFilesStrings(result["foundFilesStrings"])
        print()

    if result["foundFilesRegex"]:
        printFoundFilesRegex(result["foundFilesRegex"])
        print()

    if result["foundValueObjects"]:
        printFoundValueObjectsRegex(result["foundValueObjects"])
        print()

    if any(values for values in result.values()):
        raise RuntimeError("🔴 Erro ao executar o script inspect-code.py")

    print("🟢 \033[32mSucesso ao executar o script inspect-code.py\033[0m")


if __name__ == "__main__":
    main()
