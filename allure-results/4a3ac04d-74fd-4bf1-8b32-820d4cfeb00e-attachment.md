# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.js >> api tests
- Location: Tests\api.spec.js:8:1

# Error details

```
ReferenceError: purResponse is not defined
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
  14 | await expect(response.status()).toBe(201);
  15 | 
  16 | const getResponse = await request.get(  "https://reqres.in/api/users/2");
  17 | const getRespBody = await getResponse.json();
  18 | console.log(getResponse.status());
  19 | await expect(getRespBody).not.toBe(null);
  20 | await expect(getResponse.status()).toBe(200);
  21 | 
  22 | 
  23 | const patchResponse = await request.patch("https://reqres.in/api/users/2", {data: payload, headers:{'Accept':"application/json", }});
  24 | const patchresponseBody = await patchResponse.json();
  25 | console.log("patchResponse status is: " +patchResponse.status());
  26 | await expect(patchResponse.status()).toBe(200);
  27 | 
  28 | 
  29 | const putResponse = await request.put("https://reqres.in/api/users/2", {data: {"name":"HMVSh", "job": "zion resident",   "cellNo": "2015612121"}});
> 30 | const putRespBody = await purResponse.json();
     |                     ^ ReferenceError: purResponse is not defined
  31 | console.log(putResponse.status());
  32 | await expect(putResponse.status().toBe(200));
  33 | await expect(putRespBody).not.toBe(null);
  34 | 
  35 | 
  36 | });
```