import '@fontsource-variable/geist/index.css';
import './globals.css';
import {content} from './content';
export const metadata = {title: content.title + ' ❤️', robots: {index:false, follow:false}};
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
