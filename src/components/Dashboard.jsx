import React, { useState, useEffect } from 'react'
import { database } from './Firebase'
import { ref, onValue, set } from 'firebase/database'
import { ImProfile } from "react-icons/im";

const Dashboard = () => {

  const [sensorData, setSensorData] = useState({
    Temperature: 0,
    Humidity: 0,
    Gas: 0,
    Buzzer: false,
  })

  useEffect(() => {

    const sensorRef = ref(database, "Sensor")

    const unsubscribe = onValue(sensorRef, (snapshot) => {

      if (snapshot.exists()) {

        const data = snapshot.val()

        console.log("Firebase Data:", data)

        setSensorData({
          Temperature: data.Temperature || 0,
          Humidity: data.Humidity || 0,
          Gas: data.Gas || 0,
          Buzzer: data.Buzzer || false,
        })

      } else {
        console.log("No data found at Sensor")
      }

    })

    return () => unsubscribe()

  }, [])


  // Toggle Buzzer
  const toggleBuzzer = () => {

    const newStatus = !sensorData.Buzzer

    const buzzerRef = ref(database, "Sensor/Buzzer")

    set(buzzerRef, newStatus)
      .then(() => {
        console.log(
          "Buzzer:",
          newStatus ? "ON" : "OFF"
        )
      })
      .catch((error) => {
        console.error("Error updating buzzer:", error)
      })
  }


  return (
    <>
      <h1><ImProfile /> Smart IOT Dashboard </h1>

      <p>Temperature: {sensorData.Temperature}</p>

      <p>Humidity: {sensorData.Humidity}</p>

      <p>Gas: {sensorData.Gas}</p>

      <p>
        Buzzer: {sensorData.Buzzer ? "ON" : "OFF"}
      </p>

      <button onClick={toggleBuzzer}>
        {sensorData.Buzzer ? "Turn OFF Buzzer" : "Turn ON Buzzer"}
      </button>

    </>
  )
}

export default Dashboard