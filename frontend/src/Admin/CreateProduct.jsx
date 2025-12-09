import React, { useEffect, useState } from 'react'
import '../AdminStyles/CreateProduct.css'
import Navbar from '../Components/Navbar'
import PageTitle from '../Components/PageTitle'
import Footer from '../Components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { createProduct, removeError, removeSuccess } from '../features/admin/adminSlice'
import { toast } from 'react-toastify'


function CreateProduct() {

    
    const {success,loading,error}=useSelector(state=>state.admin)
    const [name,setName]=useState("")
    const [price,setPrice]=useState("")
    const [description,setDescription]=useState("")
    const [category,setCategory]=useState("")
    const [stock,setStock]=useState("")
    const [image,setImage]=useState([])
    const [imagePreview,setImagePreview]=useState([])
   

    const categories=['Glass','Shirt','Mobile','Dress','Laptop','T-Shirt','Toy']

    const dispatch=useDispatch()
    // console.log(loading)

    const createProductSubmit=(e)=>{
        // console.log("first")
        e.preventDefault()
        const myForm=new FormData()
        myForm.set('name',name)
        myForm.set('price',price)
        myForm.set('description',description)
        myForm.set('category',category)
        myForm.set('stock',stock)


        image.forEach((img)=>{
            myForm.append("image",img)
        })
        // console.log("confirm1")
        dispatch(createProduct(myForm))
    }

    useEffect(()=>{
      if(error)
      {
        toast.error(error,{position:"top-center",autoClose:3000})
        dispatch(removeError())
      }
    },[error])

    useEffect(()=>{
      if(success)
      {
         toast.success("Product Created Successfully",{position:"top-center",autoClose:3000})
         setName("")
         setPrice("")
         setDescription("")
         setCategory("")
         setStock("")
         setImage([])
         setImagePreview([])
         dispatch(removeSuccess())
        
      }
    },[success])

    const createProductImage=(e)=>{
        const files=Array.from(e.target.files)
        // console.log(files)
        setImage([])
        setImagePreview([])

        files.forEach((file)=>{
            const reader=new FileReader()
            reader.onload=()=>{
                if(reader.readyState==2)
                {
                    setImage((old)=>[...old,reader.result])
                    setImagePreview((old)=>[...old,reader.result])
                }
            }
            reader.readAsDataURL(file)
        })
    }





  return (
    <div>
        <PageTitle title="Create Product"/>
        <Navbar/>
        <div className="create-product-container">
            <h1 className="form-title">Crete Product</h1>
            <form className="product-form" encType='multipart/form-data' onSubmit={createProductSubmit}>
                <input type="text" className="form-input" placeholder='Enter product name' required name='name' value={name} onChange={(e)=>setName(e.target.value)}/>

                <input type="number" className="form-input" placeholder='Enter product price' required name='price' value={price} onChange={(e)=>setPrice(e.target.value)}/>

                <input type="text" className="form-input" placeholder='Enter product description' required name='description' value={description} onChange={(e)=>setDescription(e.target.value)}/>

                <select name="category" className="form-select" required value={category} onChange={(e)=>setCategory(e.target.value)}>
                    <option value="">Choose a category</option>
                    {
                        categories.map((item)=>(

                            <option value={item} key={item}>{item}</option>
                        ))
                    }
                </select>

                <input type="text" className="form-input" placeholder='Enter product stock' required name='stock' value={stock} onChange={(e)=>setStock(e.target.value)}/>

                <div className="file-input-container" onChange={createProductImage}>
                    <input type="file" className="form-input-image" accept='image/' multiple name='image'/>
                </div>
                <div className="image-preview-container">
                    {
                        imagePreview.map((img,index)=>(
                               
                            <img src={img} alt="Product Preview" className='image-preview' key={index} />
                        ))
                    }
                </div>
                <button className="submit-btn" disabled={loading}>{loading?"Creating...":'Create'}</button>
            </form>
        </div>

        <Footer/>
    </div>
  )
}

export default CreateProduct