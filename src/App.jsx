import { useAtom } from 'jotai'
import './App.css'
import { Appbar } from './components/Appbar'
import { themeAtom } from './store/atoms/themeAtom'

export const App = () => {
  const [theme, setTheme] = useAtom(themeAtom)

  console.log(theme);
  

 return<div className={`${theme === 'light' ? 'bg-white text-black' : 'bg-[#151515] text-white'} transition-all ease-in-out duration-600 h-screen`}>
    <Appbar />
    </div>
}