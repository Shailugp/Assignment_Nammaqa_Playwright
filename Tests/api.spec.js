const {expect, test} = require('@playwright/test');

const payload = {"name": "Shailu",
  "job": "gp",
  "cellNo": "2015612121"
}

test("api tests", async ({request})   => {

const response  = await request.post("https://reqres.in/api/users", {data: payload, headers:{'Accept':'application/json',}});
console.log(response.status());
const responseBody = await response.json();
console.log(responseBody);
await expect(response.status()).toBe(201);

const getResponse = await request.get(  "https://reqres.in/api/users/2");
const getRespBody = await getResponse.json();
console.log(getResponse.status());
await expect(getRespBody).not.toBe(null);
await expect(getResponse.status()).toBe(200);


const patchResponse = await request.patch("https://reqres.in/api/users/2", {data: {"cellNo": "2015612121", }, headers:{'Accept':"application/json", }});
const patchresponseBody = await patchResponse.json();
console.log("patchResponse status is: " +patchResponse.status());
await expect(patchResponse.status()).toBe(200);


const putResponse = await request.put("https://reqres.in/api/users/2", {data: { "name": "Shailu",
  "job": "gp","cellNo": "2015612721", }});
const putRespBody = await putResponse.json();
console.log(putResponse.status());
await expect(putResponse.status()).toBe(200);
await expect(putRespBody).not.toBe(null);



});

