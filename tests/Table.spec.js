const{test,expect}=require("@playwright/test");
const { table } = require("console");

test("Pagetable",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
const tables=await page.locator("#productTable");
//__________________________________________________________________
//Num of coloumn count
const coloumns=await tables.locator("thead tr th");
console.log("Number of coloumn:"+await coloumns.count());
await expect(await coloumns.count()).toBe(4);
//__________________________________________________________________
//Num of row count
const rows=await tables.locator("tbody tr");
console.log("Total num of rows",+await rows.count());
 await expect(await rows.count()).toBe(5)
 
/*
 //apply filter to filter any row
 const filterRattaCode=rows1.filter({
    has:page.locator('td'),
    hasText:'Smartwatch'
    
 })
    */
 //await filterRattaCode.locator('input').check();

 //____________________________________________
 //Select multiple product by re-usable function
/*await SelectProduct(rows1,page,'Smartwatch');
 async function SelectProduct(rows1,page,name){
const RattaCode=rows1.filter({
has:page.locator('td'),
hasText:'name'
})
await RattaCode.locator('input').check();
 }*/
//######################################################################
 /*
await selectProduct(rows, page, '1')
await selectProduct(rows, page, '3')
await selectProduct(rows, page, '5')

await page.waitForTimeout(5000)
})

async function selectProduct(rows, page, name)
{
    const machedRow = rows.filter({
        has: page.locator('td'),
        hasText: name
    })
    await machedRow.locator('input').check()
}
//Get value of table
*/
for(let i=0;i<=await rows.count();i++)
    { const row=rows.nth(i);
         const tds= row.locator('td');
          for(let j=0;j<await tds.count()-1;j++)
            { console.log(await tds.nth(j).textContent());

             }
            }

//Pagination and page count...get value of all the tables
const pages=await page.locator('.pagination li a');
console.log('num of pages '+await pages.count());
for(let p=0;p<await pages.count();p++){
if(p>0){
await pages.nth(p).click();

}
for(let i=0;i<=await rows.count();i++)
    { const row=rows.nth(i);
         const tds= row.locator('td');
          for(let j=0;j<await tds.count()-1;j++)
            { console.log(await tds.nth(j).textContent());

             }
            }

}

await page.waitForTimeout(5000)
})



