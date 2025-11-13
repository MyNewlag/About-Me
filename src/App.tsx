
import Layout from "./layout/layout";
import { useAppSelector } from "./redux/reduxHooks";


function App() {

  const {theme}=useAppSelector(state=>state.darkMode)


  return (
    <div className={`bg-gray-100 dark:bg-gray-600  px-9 md:px-20 lg:px-30 
      ${theme}`}>
      <Layout/>
    </div>
  )
}

export default App
