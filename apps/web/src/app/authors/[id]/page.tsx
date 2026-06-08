import AuthorTemplate from '@/components/templates/AuthorTemplate';

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <AuthorTemplate authorId={Number(id)} />;
}
