import React from 'react';
import CustomButton from './shared/CustomButton';
const Navbar = () => {
    return (
        <header className="px-20 py-4 fixed top-0 z-30 bg-white w-full flex justify-between">
            {/*left part*/}
            <div>
                <h1 className="text-4xl font-semibold">UniManage</h1>
            </div>
            {/*Right part*/}
            <div className='flex items-center gap-16'>
                <nav className='text-lg space-x-8'>
                    <a href="/">Dashboard</a>
                    <a href="/students">Students</a>
                    <a href="/courses">Courses</a>
                    <a href="/faculty">Faculty</a>
                    <a href="/contact">Contact</a>

                </nav>
                <CustomButton text="Login" link="/login" islogin={true}/>

            </div>
        </header>
    )
}
export default Navbar;