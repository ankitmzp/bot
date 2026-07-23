// const API_URL = "http://localhost:5165/api/chat";

// export async function sendMessage(message) {
//     const response = await fetch(API_URL, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//             message: message
//         })
//     });

//     console.log("ankit");
//     if (!response.ok) {
//         throw new Error("Unable to contact server");
//     }

//     return await response.json();
// }