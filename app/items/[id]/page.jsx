import ItemClient from './ItemClient';

export default async function Page({ params }) {
  const { id } = await params;   // ✅ await because it's now a Promise
  return <ItemClient id={id} />;
}
