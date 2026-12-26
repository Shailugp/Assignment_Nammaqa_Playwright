# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.js >> api tests
- Location: Tests\api.spec.js:8:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 429
```

# Test source

```ts
  1  | const {expect, test} = require('@playwright/test');
  2  | 
  3  | const payload = {"name": "Shailu",
  4  |   "job": "gp",
  5  |   "cellNo": "2015612121"
  6  | }
  7  | 
  8  | test("api tests", async ({request})   => {
  9  | 
  10 | const response  = await request.post("https://reqres.in/api/users", {data: payload, headers:{'Accept':'application/json',}});
  11 | console.log(response.status());
  12 | const responseBody = await response.json();
  13 | console.log(responseBody);
> 14 | await expect(response.status()).toBe(201);
     |                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  15 | 
  16 | const getResponse = await request.get(  "https://reqres.in/api/users/2");
  17 | const getRespBody = await getResponse.json();
  18 | console.log(getResponse.status());
  19 | await expect(getRespBody).not.toBe(null);
  20 | await expect(getResponse.status()).toBe(200);
  21 | 
  22 | 
  23 | const patchResponse = await request.patch("https://reqres.in/api/users/2", {data: {"cellNo": "2015612121", }, headers:{'Accept':"application/json", }});
  24 | const patchresponseBody = await patchResponse.json();
  25 | console.log("patchResponse status is: " +patchResponse.status());
  26 | await expect(patchResponse.status()).toBe(200);
  27 | 
  28 | 
  29 | const putResponse = await request.put("https://reqres.in/api/users/2", {data: { "name": "Shailu",
  30 |   "job": "gp","cellNo": "2015612721", }});
  31 | const putRespBody = await putResponse.json();
  32 | console.log(putResponse.status());
  33 | await expect(putResponse.status()).toBe(200);
  34 | await expect(putRespBody).not.toBe(null);
  35 | 
  36 | 
  37 | //400 staus codes apis
  38 | const response1 = await request.post("https://reqres.in/api/register", {data: {"email":"sydney@fife", }});
  39 | console.log(response1.status());
  40 | });
  41 | 
  42 | 
```