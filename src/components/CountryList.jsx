import styles from "./CountryList.module.css";

import Message from "./Message";
import CountryItem from "./CountryItem";
import { useCitiesContext } from "../contexts/CitiesContext";

function CountryList() {
  const { cities, isLoading } = useCitiesContext();
  const countriesMap = new Map();
  cities.forEach((city) => {
    // Use the country name as the unique key in the map
    if (!countriesMap.has(city.country)) {
      countriesMap.set(city.country, {
        country: city.country,
        emoji: city.emoji,
      });
    }
  });

  // Convert the Map values back to an array
  const countries = Array.from(countriesMap.values());

  if (!countries.length)
    return (
      <Message
        message={"Add your first city by clicking on a city on the map! "}
      />
    );

  return (
    <ul className={styles.countryList}>
      {countries.map((country, ind) => (
        <CountryItem country={country} key={ind} />
      ))}
    </ul>
  );
}

export default CountryList;
