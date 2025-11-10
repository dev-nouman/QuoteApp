const quote = document.getElementById("quote");
const author = document.getElementById("author");
const api_url = "https://api.api-ninjas.com/v2/randomquotes";


//FETCH QUOTES FROM API

async function getQuote(url) {
  const response = await fetch(url, {
    headers: { "X-Api-Key": "ENTER-API-KEY" },
    /*GET YOUR FREE QUOTES API FROM https://api-ninjas.com/ AND PASTE YOUR API KEY IN THE LINE ABOVE*/
  });

  const data = await response.json();
  // console.log(data);

  const firstQuote = data[0];
  quote.innerHTML = firstQuote.quote;
  author.innerHTML = firstQuote.author;
}

getQuote(api_url);


// FUNCTION TO TWEET

function tweet() {
  const quoteText = quote.innerHTML;
  const authorText = author.innerHTML;

  const tweetContent = encodeURIComponent(quoteText + "\n~ " + authorText);

  window.open(
    "https://x.com/intent/tweet?text=" + tweetContent,
    "Tweet Window",
    "width=600,height=400"
  );
}