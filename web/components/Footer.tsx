export default function Footer({ email }: { email?: string }) {
  return (
    <footer className="text-center py-6 font-serif text-sm">
      {email && (
        <a href={`mailto:${email}`} className="text-blue-700 hover:underline">
          Email webmaster
        </a>
      )}
    </footer>
  );
}
