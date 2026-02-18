export async function webtrigger() {  
  const data = {"hello": "world"}
  return {
    statusCode: 200,
    contentType: "application/json",
    body: JSON.stringify(data)
  };
}