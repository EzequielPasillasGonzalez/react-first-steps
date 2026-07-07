// export function MyAwesomeApp() {
//   return (
//     <>
//       <h1>Cheke</h1>
//       <h3>Pasillas</h3>
//     </>
//   );
// }

import { CSSProperties } from "react";

const firstName = "Cheke";
const lastName = "Pasillas";
const favoriteGames = ["Red Dead Redemtion", "Silksong", "HollowKnight"];
const isActive = true;

const address = {
  zipCode: "ABC, 123",
  country: "Street sgt",
};

// const myStyles = {
//   backgroundColor: "#fafa",
//   borderRadius: 10,
//   padding: 10,
// };

const myStyles: CSSProperties = {
  backgroundColor: "#fafa",
  borderRadius: 10,
  padding: 10,
  marginTop: 50,
};

export const MyAwesomeApp = () => {
  //   const firstName = "Cheke";
  //   const lastName = "Pasillas";
  //   const favoriteGames = ["Red Dead Redemtion", "Silksong", "HollowKnight"];
  //   const isActive = true;

  //   const address = {
  //     zipCode: "ABC, 123",
  //     country: "Street sgt",
  //   };
  return (
    <>
      <h1>{firstName}</h1>

      <h3>{lastName}</h3>

      <p>{favoriteGames}</p>

      <p>{favoriteGames.join(", ")}</p>

      <p>{2 + 2}</p>

      <h1>{isActive ? "Activo" : "No activo"}</h1>

      <p>{JSON.stringify(address)}</p>

      <p>{address.country}</p>

      <p>{address.zipCode}</p>

      <p
        // style={{
        //   backgroundColor: "#fafa",
        //   borderRadius: 10,
        //   padding: 10,
        // }}
        style={myStyles}
      >
        Párrafo con estilo
      </p>
    </>
  );
};
