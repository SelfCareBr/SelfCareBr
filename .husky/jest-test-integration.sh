texto=`git diff --name-only next HEAD`
texto=`echo "$texto" | tr " " "\n" | sed 's/.*\///g'`
texto=`echo "$texto" | tr '\n' ' '`

IFS=' ' read -ra texto_array <<< "$texto"

echo "Analisando arquivos modificados para execução de testes..."
for i in "${texto_array[@]}"
do
  if echo $i | grep -q "\\.test\\.ts"; then
    testes_api_core=$testes_api_core" "$i
  elif echo $i | grep -q "\\.controller\\.ts"; then
    testes_api_core=$testes_api_core" "`echo $i | sed 's/\\.ts/\\.test\\.ts/g'`
  elif echo $i | grep -q "\\.use-case\\.ts"; then
    auxUm=`echo $i | sed 's/\\.ts/\\.test\\.ts/g'`
    auxDois=`echo $auxUm | sed 's/use-case/controller/g'`
    auxTres=`echo $auxDois | sed 's/domain/application/g'`
    testes_api_core=$testes_api_core" "$auxTres
  fi

  if echo $i | grep -q "\\.repository\\.ts"; then
    testes_backend_lib=$testes_backend_lib" "`echo $i | sed 's/\\.ts/\\.test\\.ts/g'`
  fi

done

if [ -z "$testes_api_core" ]; then
  echo "App api-core - Não tiveram alterações significativas para rodar os testes de integração."
else
  echo "Testes de integração - api-core"
  testes_api_core=`echo $testes_api_core`
  num_palavras=$(echo "$testes_api_core" | wc -w)

  if [ $num_palavras -gt 10 ]; then
    metade=$((num_palavras / 2))
    variavelUm=$(echo "$testes_api_core" | cut -d' ' -f1-$((metade)))
    variavelDois=$(echo "$testes_api_core" | cut -d' ' -f$((metade+1))-$((num_palavras)))

    variavelUm=`echo $variavelUm | sed -e 's/ /|/g'`  
    variavelDois=`echo $variavelDois | sed -e 's/ /|/g'`

    yarn nx test:integration api-core --no-cache --test-file $variavelUm
    yarn nx test:integration api-core --no-cache --test-file $variavelDois
  else
    testes_api_core=`echo $testes_api_core | sed -e 's/ /|/g'` 

    yarn nx test:integration api-core --no-cache --test-file $testes_api_core
  fi
fi

if [ -z "$testes_backend_lib" ]; then
  echo "Lib backend-modules - Não tiveram alterações significativas para rodar os testes de integração."
else
  echo "Testes de integração - BibliLiboteca backend-modules"
  testes_backend_lib=`echo $testes_backend_lib`
  num_palavras=$(echo "$testes_backend_lib" | wc -w)

  if [ $num_palavras -gt 10 ]; then
    metade=$((num_palavras / 2))
    variavelUm=$(echo "$testes_backend_lib" | cut -d' ' -f1-$((metade)))
    variavelDois=$(echo "$testes_backend_lib" | cut -d' ' -f$((metade+1))-$((num_palavras)))

    variavelUm=`echo $variavelUm | sed -e 's/ /|/g'`  
    variavelDois=`echo $variavelDois | sed -e 's/ /|/g'`

    yarn nx test:integration backend-modules --no-cache --test-file $variavelUm
    yarn nx test:integration backend-modules --no-cache --test-file $variavelDois
  else
    testes_backend_lib=`echo $testes_backend_lib | sed -e 's/ /|/g'` 

    yarn nx test:integration backend-modules --no-cache --test-file $testes_backend_lib
  fi
fi