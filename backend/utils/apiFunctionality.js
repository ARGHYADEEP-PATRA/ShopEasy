//this functionality is created for searching filtering and if some api logic then 
class APIFunctionality{
    constructor(query,queryStr)
    {
        this.query=query
        this.queryStr=queryStr
    }

    search()
    {
        const keyword=this.queryStr.keyword?{
            name:{
                $regex:this.queryStr.keyword,
                $options:'i'                //for case insensitive
            }
    }:{}
    
    // console.log(keyword)
    this.query=this.query.find({...keyword})      //its posible because the this.query take the functionlity of the Product.find() 
    
    return this;          //very importent 

    }

    filter()
    {
        const querycopy={...this.queryStr}
        // console.log(querycopy)
        const removefields=['keyword','page','limit']
        removefields.forEach(val=>delete querycopy[val])
        // console.log(querycopy)
        this.query=this.query.find(querycopy)
        return this
    }

    pagination(resultPerPage){
        const currentPage=Number(this.queryStr.page) || 1
        // console.log(typeof currentPage)
        const skip=resultPerPage*(currentPage-1)
        this.query=this.query.limit(resultPerPage).skip(skip)
        return this

    }
}

export default APIFunctionality;