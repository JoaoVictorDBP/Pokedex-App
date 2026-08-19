// função para coletar o id do pokemon para buscar a imagem

export function getId(url) {
  const segments = url.split('/');
  return segments[segments.length - 2];
}