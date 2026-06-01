import NotFoundContent from "@/components/NotFoundContent/NotFoundContent"; 

export const metadata = {
  title: 'Page not found | NoteHub',
  description: 'Sorry, the page you are looking for does not exist.',
};

export default function NotFound() {
  return <NotFoundContent />;
}