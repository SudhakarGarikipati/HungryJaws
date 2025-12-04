import { useRouteError } from "react-router";
const Error = () =>
{
    const err = useRouteError();
    console.log(err);
    return(
        <div className="error">
            <h1>😔 Oops! Something Went Wrong</h1>
            <h3> {err.status} : {err.statusText}</h3>
            <p>
                We're really sorry—something didn’t go as planned.
                Whether it’s a missing meal, a broken link, or a hiccup in the system, we’re already working to fix it. In the meantime, here’s what you can do
            </p>
            <p>
                <b>
                    🔧 Try These Quick Fixes
                </b>
                </p>
                <div>
                <ul>
                    <li>Refresh the page or restart the app</li>
                    <li>Check your internet connection</li>
                    <li>Go back to the Home Page</li>
                    <li>Contact our support team if the issue persists</li>
                </ul>
                </div>
                <p>
                <b>📞 Need Help?</b>
                    Our support team is just a tap away.
                    Live Chat: Available 24/7 in the app
                    Email: support@hungryjaws.com
            </p>
            <p>
                <b>🙏 Thanks for Your Patience</b>
                We appreciate you sticking with us. Every meal matters—and so do you.
            </p>

        </div>
    )
};
export default Error;