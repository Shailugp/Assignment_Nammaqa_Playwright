# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api.spec.js >> api tests
- Location: Tests\api.spec.js:7:1

# Error details

```
ReferenceError: application is not defined
```

# Test source

```ts
  1  | const {expect, test} = require('@playwright/test');
  2  | 
  3  | const payload = {"name": "Shailu",
  4  |   "job": "gp"
  5  | }
  6  | 
  7  | test("api tests", async ({request})   => {
  8  | 
  9  | const response  = await request.post("https://reqres.in/api/users", {data: payload, headers:{'Accept':'application/json',}});
  10 | console.log(response.status());
  11 | const responseBody = await response.json();
  12 | console.log(responseBody);
  13 | await expect(response.status()).toBe(201);
  14 | 
  15 | const getResponse = await request.get(  "https://reqres.in/api/users/2");
  16 | const getRespBody = await response.json();
  17 | console.log(getResponse.status());
  18 | await expect(getRespBody).not.toBe(null);
  19 | await expect(getResponse.status()).toBe(200);
  20 | 
  21 | 
> 22 | const patchResponse = await response.patch("https://reqres.in/api/users/2", {data: "cellno: 2012675121", headers:{Accept:application/json, }});
     |                                                                                                                          ^ ReferenceError: application is not defined
  23 | console.log(response.status());
  24 | const patchresponseBody = await response.json();
  25 | await expect(patchResponse).toBe(201);
  26 | });
```