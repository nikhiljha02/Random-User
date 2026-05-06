import { useState } from "react";
import "./App.css";
import { useEffect } from "react";
import UserProfile from "./components/UserProfile";

function App() {
    const [userData, setUserData] = useState({});
    const [count, setCount] = useState(0);

    useEffect(() => {
        async function fetchData(params) {
            let response = await fetch("https://api.freeapi.app/api/v1/public/randomusers/user/random");
            let data = await response.json();
            if (data) {
                setUserData(data.data);
            }
        }

        fetchData();
    }, [count]);
    return (
        <>
            <h3>Random user</h3>
            <p>Total Fetch: {count}</p>
            {Object.keys(userData).length == 0 ? <p>Loading.......</p> : <UserProfile prop={userData} state={setCount} />}
        </>
    );
}

export default App;
