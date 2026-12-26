# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.js >> api tests
- Location: Tests\api.spec.js:8:1

# Error details

```
TypeError: response.patch is not a function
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
  17 | const getRespBody = await response.json();
  18 | console.log(getResponse.status());
  19 | await expect(getRespBody).not.toBe(null);
  20 | await expect(getResponse.status()).toBe(200);
  21 | 
  22 | 
> 23 | const patchResponse = await response.patch("https://reqres.in/api/users/2", {data: payload, headers:{'Accept':"application/json", }});
     |                                      ^ TypeError: response.patch is not a function
  24 | console.log(patchResponse.status());
  25 | const patchresponseBody = await response.json();
  26 | await expect(patchResponse).toBe(201);
  27 | });
```