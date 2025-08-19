import React, { use } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const Manager = () => {
    const [id, setid] = useState(0)
    const [showpass, setshowpass] = useState(false)
    const togglepass = () => setshowpass(!showpass)
    const [form, setform] = useState({ url: "", username: "", password: "", id: 0 })
    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    const getpasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        const storedPasswords = await req.json();
        console.log(storedPasswords);
        setpasswordsarr(storedPasswords);
    }
    const [passwordsarr, setpasswordsarr] = useState([])
    const [isEditing, setIsEditing] = useState(false);
    useEffect(() => {
        getpasswords();

    }, []);
    const savepassword = async () => {
        let newId = form.id;
        if (!isEditing) {
            newId = Date.now();
        }
        toast.success('Password saved!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        setpasswordsarr([...passwordsarr, { ...form, id: newId }])
        await fetch("http://localhost:3000/", {
            method: "POST", headers: {
                "Content-Type": "application/json"
            }, body: JSON.stringify({ ...form, id: newId })
        })
        setform({ url: "", username: "", password: "", id: "" });
        setIsEditing(false);
    }
    const deletepassword = async (ID) => {
        const newpass = passwordsarr.filter(form => form.id !== ID)
        setpasswordsarr(newpass)
       // localStorage.setItem('passwords', JSON.stringify(newpass))
       let res = fetch("http://localhost:3000/", {
            method: "DELETE", headers: {
                "Content-Type": "application/json"
            }, body: JSON.stringify({id:ID})
        })
        toast.success('Password deleted!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }
    const editpassword = async (ID) => {
        const passwordToEdit = passwordsarr.find(i => i.id === ID);
        setform(passwordToEdit);
        setIsEditing(true);
        setpasswordsarr(passwordsarr.filter(i => i.id !== ID));
        await fetch("http://localhost:3000/", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: ID })
        });
    };
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
            <div class="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
            <div className='cont w-screen justify-center items-center h-screen py-22 sm:p-28 overflow-scroll'>
                <div className='mx-auto'>
                    <span className='text-green-500 text-xl'>{`<`}</span>
                    <span className='text-black text-xl'>Pass</span>
                    <span className='text-green-500 text-xl'>{`OP/>`}</span>
                    <h3 className='text-black font-medium text-xs'>Your Password Manager</h3>
                    <div className="inputs pt-4 p-4 flex gap-2 flex-col w-full text-xs sm:text-lg sm:w-1/2 mx-auto">
                        <div>
                            <input name="url" value={form.url} onChange={handlechange} className='border-gray-400 border-1 w-full rounded-xl text-black px-3 py-2' type="text" placeholder='Enter URL' />
                        </div>
                        <div>
                            <input name="username" value={form.username} onChange={handlechange} className='border-gray-400 border-1 w-full rounded-xl text-black px-3 py-2' type="text" placeholder='Enter Username' />
                        </div>
                        <div className='flex relative'>
                            <input name="password" value={form.password} onChange={handlechange} className='border-gray-400 border-1 w-full rounded-xl text-black px-3 py-2' type={showpass ? "text" : "password"} placeholder='Enter Password' />
                            <span className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer'>
                                {showpass ?
                                    (<svg onClick={togglepass} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" color="#000000" fill="none">
                                        <path d="M17.94 17.94C16.07 19.26 14.09 20 12 20C7.03 20 2.73 16.11 1 12C1.73 10.29 2.91 8.74 4.44 7.56M9.9 5.08C10.59 5.03 11.29 5 12 5C16.97 5 21.27 8.89 23 13C22.37 14.44 21.38 15.74 20.14 16.81M1 1L23 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    </svg>) : (
                                        <svg onClick={togglepass} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" color="#000000" fill="none">
                                            <path d="M21.544 11.045C21.848 11.4713 22 11.6845 22 12C22 12.3155 21.848 12.5287 21.544 12.955C20.1779 14.8706 16.6892 19 12 19C7.31078 19 3.8221 14.8706 2.45604 12.955C2.15201 12.5287 2 12.3155 2 12C2 11.6845 2.15201 11.4713 2.45604 11.045C3.8221 9.12944 7.31078 5 12 5C16.6892 5 20.1779 9.12944 21.544 11.045Z" stroke="currentColor" strokeWidth="2"></path>
                                            <path d="M15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12Z" stroke="currentColor" strokeWidth="2"></path>
                                        </svg>
                                    )}
                            </span>
                        </div>
                    </div>
                    <button onClick={savepassword} className='bg-green-500 w-fit text-black px-4 py-2 justify-center items-center rounded-4xl hover:bg-green-600 transition duration-300 ease-in-out font-medium flex mx-auto gap-2 cursor-pointer'>
                        Save
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" color="#000000" fill="none">
                            <path d="M12 2.00012C17.5228 2.00012 22 6.47727 22 12.0001C22 17.523 17.5228 22.0001 12 22.0001C6.47715 22.0001 2 17.523 2 12.0001M8.909 2.48699C7.9 2.8146 6.96135 3.29828 6.12153 3.90953M3.90943 6.12162C3.29806 6.9616 2.81432 7.90044 2.4867 8.90964" stroke="#141B34" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M12 8.00012V16.0001M16 12.0001L8 12.0001" stroke="#141B34" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>

                </div>
                <div className="show w-full sm:w-1/2 mx-auto text-left px-2 sm:px-5 py-5">
                    <h3 className='text-black font-bold pb-2 text-lg sm:text-2xl'>Your Passwords</h3>
                    {passwordsarr.length === 0 && <div className='text-black'>No passwords to show</div>}
                    {passwordsarr.length !== 0 && (
                        <div className="overflow-x-auto rounded-xl">
                            <table className="table-auto text-black w-full min-w-[600px] sm:min-w-0 rounded-xl text-xs sm:text-base">
                                <thead className='bg-green-800 text-white text-center'>
                                    <tr>
                                        <th className='py-2 px-2 sm:px-5'>Site</th>
                                        <th className='py-2 px-2 sm:px-5'>Username</th>
                                        <th className='py-2 px-2 sm:px-5'>Password</th>
                                        <th className='py-2 px-2 sm:px-5'>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className='bg-green-50'>
                                    {passwordsarr.map((item) => (
                                        <tr key={item.password.id}>
                                            <td className='text-center py-2 break-all'>{item.url}</td>
                                            <td className='text-center py-2 break-all'>{item.username}</td>
                                            <td className='text-center py-2 break-all'>{item.password}</td>
                                            <td className="text-center py-2">
                                                <div className="flex justify-center items-center gap-2">
                                                    <button onClick={() => editpassword(item.id)} className='cursor-pointer'><FaEdit /></button>
                                                    <button onClick={() => deletepassword(item.id)} className='cursor-pointer'><MdDelete /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

        </>
    )
}

export default Manager
