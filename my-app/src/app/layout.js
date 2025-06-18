import './index.css'
import 'rsuite/dist/rsuite-no-reset.min.css';
import { CustomProvider } from 'rsuite';


export const metadata = {
  title: "David Majomi",
  description: "David Majomi's Personal Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CustomProvider theme="dark">
        {children}
        </CustomProvider>
      </body>
    </html>
  );
}
