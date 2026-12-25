export const metadata = {
  title: {
    default: "River Valley Resort CMS",
    template: "%s | River Valley Resort CMS",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }) {
  return <>{children}</>;
}
