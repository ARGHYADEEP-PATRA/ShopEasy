class HandleError extends Error{
    constructor(message,statusCode)
    {
       super(message)   //using super we call the constructor of the parent class(hare parent class is Error) class and using the message parameter it will set the message property that is avalilable in the Error class
       this.statusCode=statusCode
       Error.captureStackTrace(this,this.constructor)
    }
}

export default HandleError;