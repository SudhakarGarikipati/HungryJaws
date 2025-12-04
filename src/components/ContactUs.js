const ContactUs = () => {
    return(
        <div className="contact-us">
            <h1>Contact Us, We're Here to Help</h1>
            <p>
                Whether you have a question, need help with an order, or just want to share feedback—we’re all ears. At Hungry Jaws, your satisfaction is our top priority.
            </p>
            <p>
                <b>💬 Customer Support</b>
                 Live Chat: Available 24/7 in the app
                Email: support@hungryjaws.com<br/>
                Phone: +1 (800) 123-4567 (9 AM – 9 PM local time)

                <u>📢 Feedback & Suggestions</u>
                We’re always improving. If you have ideas, feedback, or feature requests, drop us a note at feedback@hungryjaws.com.
            </p>
            <br/>
            <div className="p-2 m-2">
            <input type="mail" placeholder="@email" className="border-2 p-2 m-3"/>
            <input type="text" placeholder="message" className="border-2 p-2 m-3"/>
            <button className="bg-gray-300 border-2  px-6 py-2 my-4 cursor-pointer">Add</button>
            </div>
        </div>

    )
}

export default ContactUs;