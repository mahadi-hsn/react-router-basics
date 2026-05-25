import Aside from '../Aside/Aside';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import './root.css'

const Root = () => {
    return (
        <div>
            <Header></Header>
            <div className='div'>
            <Outlet></Outlet>
            <Aside></Aside>
            </div>
        </div>
    );
};

export default Root;