// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useEffect, useState } from "react";

import styles from "./Form.module.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import Message from "./Message";
import Spinner from "./Spinner";
import Button from "./Button";
import { useURLPosition } from "../hooks/useUrlPosition";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useCitiesContext } from "../contexts/CitiesContext";

const Base_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client?";

export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

function Form() {
  const navigate = useNavigate();
  const [cityName, setCityName] = useState("");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState("");
  const [isGeoCodeLoading, setIsGeoCodeLoading] = useState(false);
  const [error, setError] = useState("");
  const [emoji, setEmoji] = useState("");
  const [lat, lng] = useURLPosition();
  const { createCity, isLoading } = useCitiesContext();

  useEffect(
    function () {
      if (!lat && !lng) return;
      async function getCityData() {
        try {
          setIsGeoCodeLoading(true);
          setError("");
          setEmoji("");
          const res = await fetch(
            Base_URL + `latitude=${lat}&longitude=${lng}`,
          );
          const data = await res.json();
          setCityName(data.city || data.locality || "");
          setCountry(data.countryName);
          if (data.countryName === "")
            throw new Error(
              "that doesn't seem to be a city,Please click somewhere else😊",
            );
          setEmoji(convertToEmoji(data.countryCode));
        } catch (e) {
          setError(e.message);
        } finally {
          setIsGeoCodeLoading(false);
        }
      }
      getCityData();
    },
    [lat, lng],
  );

  async function formHandler(e) {
    e.preventDefault();
    if (!cityName && !date) return;
    const cityObj = {
      cityName,
      country,
      emoji,
      date,
      notes,
      position: {
        lat,
        lng,
      },
    };
    await createCity(cityObj);
    navigate("/app/cities");
  }

  if (isGeoCodeLoading) return <Spinner />;
  if (error) return <Message message={error} />;
  if (!lat && !lng)
    return <Message message={"Please click somewhere on the map"} />;

  return (
    <form className={`${styles.form} ${isLoading ? styles.loading : ""}`}>
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>
        <input
          id="cityName"
          onChange={(e) => setCityName(e.target.value)}
          value={cityName}
        />

        <span className={styles.flag}>{emoji}</span>
      </div>

      <div className={styles.row}>
        <label htmlFor="date">When did you go to {cityName}?</label>
        {/* <input
          id="date"
          onChange={(e) => setDate(e.target.value)}
          value={date}
        /> */}
        <DatePicker
          selected={date}
          onChange={(date) => setDate(date)}
          dateFormat={"dd-MMM-yyyy"}
          id="date"
        />
      </div>

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {cityName}</label>
        <textarea
          id="notes"
          onChange={(e) => setNotes(e.target.value)}
          value={notes}
        />
      </div>

      <div className={styles.buttons}>
        <Button onclick={formHandler} type="primary">
          Add
        </Button>
        <Button
          onclick={(e) => {
            e.preventDefault();
            navigate(-1);
          }}
          type="back"
        >
          &larr;Back
        </Button>
      </div>
    </form>
  );
}

export default Form;
