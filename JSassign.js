
let arr =  [1, 2, 3, 4];
let double = arr.map(ele => ele*2);
console.log(double);

let Input = ["apple", "banana", "cherry"];
let Output = Input.map(ele => ele.toUpperCase());
console.log(Output);


let arr_string =  ["hello", "sunshine", "world", "javascript"];
let arr_str_sort = arr_string.filter(ele => ele.length > 5);
console.log(arr_str_sort);


const students = [
  { name: 'Amit', scores: [80, 75, 90] },
  { name: 'Sara', scores: [60, 70, 65] },
  { name: 'Shree', scores: [85, 90, 92] },
  { name: 'Chetan', scores: [95, 99, 94] },
];



let avg = students.map(ele => {
    return {...ele,avg : Math.round(ele.scores.reduce((f,s) => f+s)/ele.scores.length)}
})
console.log(avg);


let filter_avg = avg.filter(ele => ele.avg>85)
console.log(filter_avg);



students
  students.map(ele => {
    return {...ele,avg : Math.round(ele.scores.reduce((f,s) => f+s)/ele.scores.length)}
})
.filter(student => student.avg >= 85)
.forEach(student => {
    console.log(`Topper : ${student.name} (avg: ${student.avg})`);
  });