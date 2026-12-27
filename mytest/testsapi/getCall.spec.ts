import {test , expect} from '@playwright/test';

test('Get call API Test', async({request})=>{

    const response =  await request.get("https://jsonplaceholder.typicode.com/posts/1");

    //body with buffer
    const responsebody = await  response.body();
    // console.log("Response Body: ", responsebody);

    //body with json
    const responsejson = await  response.json();
    // console.log("Response JSON: ", responsejson);

    //checkheaders
    const responseheaders = await response.headers();
    // console.log("Response Headers: ", responseheaders);

    //check status code
    const responsestatus = await response.status();
    // console.log("Response Status: ", responsestatus);

    //check status text
    const responsestatustext = await response.statusText();
    // console.log("Response Status Text: ", responsestatustext);

    //check headersArray
    const responsearray = await response.headersArray();
    // console.log("Response Headers Array: ", responsearray);

    //assertiions
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");
    expect(response.ok()).toBeTruthy();
    expect(responsejson).toHaveProperty("userId", 1);
    expect(responsejson).toHaveProperty("id", 1);
    expect(responsejson).toHaveProperty("title", "sunt aut facere repellat provident occaecati excepturi optio reprehenderit");
    expect(responsejson).toHaveProperty("body", "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto");
    expect(responsejson.body).toContain("quia et suscipit");
    expect(responsejson.title).toContain("sunt aut facere repellat provident occaecati excepturi optio reprehenderit");
    expect(responsejson.userId).toBe(1);
    expect(responsejson.id).toBe(1);        




    

});