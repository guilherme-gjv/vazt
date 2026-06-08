import Link from 'next/link';

type LinkProps = React.ComponentProps<typeof Link>;

export function NextLink(props: LinkProps) {
  return <Link {...props} prefetch={false} />;
}
