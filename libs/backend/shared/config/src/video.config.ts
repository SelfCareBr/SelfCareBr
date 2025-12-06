export const videoConfig = {
  provider: 'jitsi',
  jitsiBaseUrl: process.env.JITSI_BASE_URL ?? 'https://meet.jit.si',
  jitsiRoomPrefix: process.env.JITSI_ROOM_PREFIX ?? 'selfcare',
  jitsiRoomSecret: process.env.JITSI_ROOM_SECRET ?? '',
}
