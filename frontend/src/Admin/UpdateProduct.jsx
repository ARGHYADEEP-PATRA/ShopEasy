import React from 'react'
import Navbar from '../Components/Navbar'
import PageTitle from '../Components/PageTitle'
import Footer from '../Components/Footer'
import '../AdminStyles/UpdateProduct.css'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { getProductDetails } from '../features/products/productSlice'
import { removeError, removeSuccess, updateProduct } from '../features/admin/adminSlice'
import { toast } from 'react-toastify'


function UpdateProduct() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [description, setDescription] = useState("")
    const [category, setCategory] = useState("")
    const [stock, setStock] = useState("")
    const [oldImage, setOldImage] = useState([])
    const [imagePreview, setImagePreview] = useState([])

    const categories = ['Glass', 'Shirt', 'Mobile', 'Dress', 'Laptop', 'T-Shirt', 'Toy']

    const { product } = useSelector(state => state.product)
    const { success, error, loading } = useSelector(state => state.admin)
    const { id } = useParams()

    // console.log(product)

    useEffect(() => {
        if (error) {
            toast.error(error, { position: "top-center", autoClose: 3000 })
            dispatch(removeError())
        }
    }, [error])


    useEffect(() => {
        if (success) {
            toast.success("Product updated successfully ", { position: "top-center", autoClose: 3000 })
            dispatch(removeSuccess())
            navigate('/admin/products')
        }
    }, [success])


    useEffect(() => {
        dispatch(getProductDetails(id))
    }, [id])

    useEffect(() => {
        if (product) {
            setName(product.name)
            setPrice(product.price)
            setCategory(product.category)
            setOldImage(product.images)
            setDescription(product.description)
            setStock(product.stock)
        }
    }, [product])



    const handleImageChange = (e) => {
        const files = Array.from(e.target.files)
        // console.log(files)
        // setImage([])
        setImagePreview([])

        files.forEach((file) => {
            const reader = new FileReader()
            reader.onload = () => {
                if (reader.readyState == 2) {
                    // setImage((old)=>[...old,reader.result])
                    setImagePreview((old) => [...old, reader.result])
                }
            }
            reader.readAsDataURL(file)
        })
    }

    const updateProductSubmit = (e) => {
        console.log("first")
        e.preventDefault()
        const myForm = new FormData()
        myForm.set('name', name)
        myForm.set('price', price)
        myForm.set('description', description)
        myForm.set('category', category)
        myForm.set('stock', stock)


        imagePreview.forEach((img) => {
            myForm.append("image", img)
        })
        console.log("confirm1")
        dispatch(updateProduct({ id, productData: myForm }))
    }

    return (
        <div>
            <Navbar />
            <PageTitle title="Update Product" />
            <div className="update-product-wrapper">
                <h1 className="update-product-title">Update Product</h1>
                <form className="update-product-form" encType='multipart/form-data' onSubmit={updateProductSubmit} >
                    <label htmlFor="name">Product Name</label>
                    <input type="text" className='update-product-input' required id='name' name='name' value={name} onChange={e => setName(e.target.value)} />

                    <label htmlFor="price">Product Price</label>
                    <input type="number" className='update-product-input' required id='price' name='price' value={price} onChange={e => setPrice(e.target.value)} />


                    <label htmlFor="description">Product Description</label>
                    <textarea type="text" className='update-product-textarea' required id='description' name='description' value={description} onChange={e => setDescription(e.target.value)} />


                    <label htmlFor="category">Product Category</label>
                    <select name="category" id="category" className='update-product-select' value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="">Choose a Category</option>
                        {
                            categories.map((item, index) => (

                                <option value={item} key={index}>{item}</option>
                            ))
                        }
                    </select>

                    <label htmlFor="stock">Product Stock</label>
                    <input type="number" className='update-product-input' required id='stock' name='stock' value={stock} onChange={e => setStock(e.target.value)} />

                    <label htmlFor="image">Product Images</label>
                    <div className="update-product-file-wrapper">
                        <input type="file" name='image' accept='image/' className='update-product-file-input' multiple onChange={handleImageChange} />
                    </div>
                    <div className="update-product-preview-wrapper">
                        {
                            imagePreview.map((img, index) => (

                                <img src={img} key={index} alt="Product Preview" className='update-product-preview-image' />
                            ))
                        }
                    </div>
                    <div className="update-product-old-images-wrapper">
                        {
                            oldImage.map((img, index) => (

                                <img src={img.url} alt="Old Product Preview" className='update-product-old-image' key={index} />
                            ))
                        }
                    </div>
                    <button className="update-product-submit-btn">{loading?"Updating....":"Update"}</button>
                </form>
            </div>

            <Footer />
        </div>
    )
}

export default UpdateProduct