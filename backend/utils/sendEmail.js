import nodemailer from 'nodemailer'

export const sendEmail=async(options)=>{

//    const transporter= nodemailer.createTransport(    //createTransport method for creating object which will be responsible for sending mail
//     {
//         service:process.env.SMTP_SERVICE,
//         auth:{
//             user:process.env.SMTP_MAIL,
//             pass:process.env.SMTP_PASSWORD
//         }
//     }
//    )

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,          // REQUIRED on Render
    secure: false,      // true only for 465
    auth: {
      user: process.env.SMTP_MAIL,
      pass: process.env.SMTP_PASSWORD // APP PASSWORD
    }
  });

  
   const mailOptions={
    from:process.env.SMTP_MAIL,
    to:options.email,
    subject:options.subject,
    text:options.message
   }  
   await transporter.sendMail(mailOptions)                 
}