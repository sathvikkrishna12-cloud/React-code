import React, { useEffect, useState } from "react";
import axios from "axios";
import DoctorCard from "./DoctorCard";

export default function Home() {
    const [doctors, setDoctors] = useState([])
    useEffect(() => { getDoctors() }, []);
    async function getDoctors() {
        await axios.get("https://doc-back1.onrender.com/doctors")
            .then(res => setDoctors(res.data))
            .catch(err => console.log(err))
    }
    return (
        <div className="container mt-3">
            <div className="mb-3">
                <h1>Doctor details</h1>
            </div>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-2">
                {
                    doctors.map((i) => (
                        <DoctorCard key={i.id} doctor={i} />
                    ))
                }
            </div>
        </div>
    )
}