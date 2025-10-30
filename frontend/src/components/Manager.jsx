import React, { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
    const ref= useRef()
    const passwordRef= useRef()
    const [form, setform] = useState({site:"", username:"", password:""})
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
      let req = await fetch("http://localhost:3000/")
      let passwords = await req.json()
      console.log(passwords)
      setPasswordArray(passwords)
    }
    

    useEffect(() => {
        getPasswords() 

    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"
            });
      navigator.clipboard.writeText(text)
    }
    

    const showPassword =()=>{
        passwordRef.current.type = "text"
        if(ref.current.src.includes("icons/hide.png")){
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "password"
        }
        else{
            ref.current.src = "icons/hide.png"
            passwordRef.current.type = "text"
        }
    }

    const savePassword = async() => {
        if(form.site.length > 3 && form.username.length > 3 && form.password.length > 3){

            if(form.id){
            // if any such id exist in db, delete it
            await fetch("http://localhost:3000/", { method: "DELETE", headers: {"Content-Type": "application/json"}, body: JSON.stringify({ id: form.id })})
            }
            
            setPasswordArray([...passwordArray, {...form, id: uuidv4()}])
            await fetch("http://localhost:3000/", { method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({...form, id: uuidv4() })})

            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form, id: uuidv4()}]))
            // console.log([...passwordArray, {...form, id: uuidv4()}])
            setform({site:"", username:"", password:""})
            toast('Password saved!', {
                position: "top-right",
                autoClose: 1500,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark"
                });
        }
        else{
            toast('Error: Password not saved!', {
                position: "top-right",
                autoClose: 1500,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark"
                });
        }
    }

    const deletePassword = async (id) => {
        console.log("delete", id)
        let c = confirm("Do you want to delete the password?")
        if(c){
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id!==id)))
            let res = await fetch("http://localhost:3000/", { method: "DELETE", headers: {"Content-Type": "application/json"}, body: JSON.stringify({ id })})
        }
        toast('Password Deleted!', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"
            });
    }

    const editPassword = (id) => {
        console.log("edit", id)
        setform({...passwordArray.filter(i=> i.id === id)[0], id: id});
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }
 
    const handleChange = (e) => {
      setform({...form, [e.target.name]: e.target.value})
    }
    
    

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
        theme="light"
    />

      {/* <div className="absolute top-0 z-[-2] h-screen w-screen rotate-180 transform bg-teal-100 bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div> */}

      <div className="md:container min-h-[86.3vh] md:mx-auto md:px-40 py-6 md:py-10 md:max-w-5xl">
        <h1 className="flex justify-center items-center font-bold text-4xl text-center">
            <img className=" h-9" src="/icons/favicon.png" alt="" />
          <span className="text-teal-600">&lt;</span>
          <span>Pass</span>
          <span className="text-teal-600">Wallet/&gt;</span>
        </h1>
        <p className="text-teal-900 text-center text-lg">Password Manager</p>

        <div className="flex flex-col p-4 gap-5 items-center">
          <input value={form.site} onChange={handleChange} placeholder="Enter website URL" className="bg-white rounded-full text-black border border-teal-600 w-full p-2 py-1" type="text" name="site" id="site" />

          <div className="flex flex-col justify-between gap-5 md:flex-row md:justify-between w-full">
            <input value={form.username} onChange={handleChange} placeholder="Enter username" className="bg-white rounded-full text-black border border-teal-600 w-full p-2 py-1" type="text" name="username" id="username" />

            <div className="relative">
            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder="Enter password" className="bg-white rounded-full text-black border border-teal-600 w-full p-2 py-1" type="password" name="password" id="password" />
            <span className="absolute right-[3px] top-[4px] cursor-pointer" onClick={showPassword}>
                <img ref={ref} className="p-1" width={25} src="icons/eye.png" alt="eye" /> 
            </span>
            </div>

          </div>

          <button onClick={savePassword} className="flex justify-center items-center w-fit rounded-full bg-teal-400 hover:bg-teal-300 px-6 py-2 gap-2 border border-teal-600">
            <lord-icon src="https://cdn.lordicon.com/efxgwrkc.json" trigger="hover"></lord-icon>
            Save</button>
        </div>

        <div className="passwords px-2">
            <h2 className="font-bold text-2xl py-2">Your Passwords</h2>
            {passwordArray.length === 0 && <div>No passwords</div>}
            {passwordArray.length != 0 && 
            <table className="table-auto w-full rounded-lg overflow-hidden mb-6">
                <thead className="bg-teal-600 text-white">
                    <tr>
                        <th className="py-2">Site</th>
                        <th className="py-2">Username</th>
                        <th className="py-2">Password</th>
                        <th className="py-2">Actions</th>
                    </tr>
                </thead>
                <tbody className="bg-teal-100">
                    {passwordArray.map((item, index)=>{
                        return <tr key={index}>
                        <td className="text-center py-2 border border-white">
                            <div className="flex justify-center items-center gap-2">
                                <a href={item.site} target="_blank">{item.site}</a>
                                <div onClick={()=>{copyText(item.site)}}>
                                    <img width={20} src="/icons/icons8-clone-figure.gif" alt="" />
                                </div>
                            </div>
                        </td>
                        <td className="text-center py-2 border border-white">
                            <div className="flex justify-center items-center gap-2">
                                <span>{item.username}</span>
                                <div onClick={()=>{copyText(item.username)}}>
                                    <img width={20} src="/icons/icons8-clone-figure.gif" alt="" />
                                </div>
                            </div>
                        </td>
                        <td className="text-center py-2 border border-white">
                            <div className="flex justify-center items-center gap-2">
                                <span>{"*".repeat(item.password.length)}</span>
                                <div onClick={()=>{copyText(item.password)}}>
                                    <img width={20} src="/icons/icons8-clone-figure.gif" alt="" />
                                </div>
                            </div>
                        </td>
                        <td className="flex justify-center items-center gap-1 px-1 text-center py-2 border border-white">
                            <span className=" cursor-pointer" onClick={()=>{editPassword(item.id)}}>
                                <lord-icon
                                    src="https://cdn.lordicon.com/exymduqj.json"
                                    trigger="hover"
                                    style={{"width":"25px","height":"25px"}}>
                                </lord-icon>
                            </span>                            
                            <span className="cursor-pointer" onClick={()=>{deletePassword(item.id)}}>
                                <lord-icon
                                    src="https://cdn.lordicon.com/hwjcdycb.json"
                                    trigger="hover"
                                    style={{"width":"25px","height":"25px"}}>
                                </lord-icon>
                            </span>                            
                        </td>
                    </tr>
                    })}
                </tbody>
            </table>  }
        </div>
      </div>
    </>
  );
};

export default Manager;
