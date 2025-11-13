
import Content from './content/Content.tsx';
import Footer from './footer/Footer';
import Navdar from './navdar/Navdar.tsx';

const Layout = () => {
    return (
        <div className='py-5 '>
            <Navdar/>
            <Content/>
            <Footer/>
        </div>
    );
}

export default Layout;
