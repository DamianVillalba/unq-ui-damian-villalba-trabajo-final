export const ERROR_MESSAGES = {
  repeated: 'La palabra ya fue utilizada.',
  notChained: 'La palabra no respeta la regla de encadenamiento.',
  notFound: 'La palabra no existe.',
  network: 'No pudimos validar la palabra. Revisá tu conexión y probá de nuevo.',
}

export function getErrorMessage(error) {
  return error?.response?.data?.message ?? ERROR_MESSAGES.network
}
