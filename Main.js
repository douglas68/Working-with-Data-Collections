//Part 1


let str="ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";
//let str= "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232";
let cell= [];
let x = 0;

console.log(`Part 1`);
for(let i =0; i< str.length; i++){
    if (!cell[x]){
        cell[x] = "";
    }
    if(str[i] !='\n'){

        //cell[x] = "";
        
        cell[x] += str[i];


    }else { // skip

        console.log(cell[x]);
        x++;
    }
   
}

if (str[str.length - 1] !== "\n") {
    console.log(cell[x]);
}

//Part 2

console.log(`Part Two`);

let table = [];

for( let i= 0; i < cell.length; i++){
    table.push(cell[i].split(","));
}

console.log(table);

//Part 3 

console.log(`Part 3`);

let header = table[0];
let result=[];


for(let i= 1; i < table.length; i++){
    let data = {};

    for (let j = 0; j < header.length; j++){

        data[header[j].toLowerCase()] = table[i][j];

    }
    result.push(data);
}

console.log(result);

//Part 4
console.log(`Part 4`);

// Remove the last element from the sorted array.
result.pop();
// Insert the following object at index 1:
result.splice(1, 0, { id: "48", name: "Barry", occupation: "Runner", age: "25" });
// Add the following object to the end of the array:
result.push({ id: "7", name: "Bilbo", occupation: "None", age: "111" });
console.log(result);

//Finally, use the values of each object within the array and the array’s length property to calculate the average age of the group. This calculation should be accomplished using a loop.
let all= 0; 

for(let k=0; k < result.length; k++){

    all += Number(result[k].age);

}

let average = all/result.length;

console.log(`The average is ${average}` );

//Part 5

console.log(`Part 5`);

let csvFormat ="";
let back =Object.keys(result[0]);
csvFormat += back.join(",") + "\n"



for (let i = 0; i < result.length; i++) {
    let row = [];

    for (let j = 0; j < back.length; j++) {
        row.push(result[i][back[j]]);
    }

    csvFormat += row.join(",") + "\n";
}


console.log(csvFormat);




////done
