const cl = console.log;

const blogform = document.getElementById('blogform');
const titleControl = document.getElementById('title');
const contentControl = document.getElementById('content');
const blogcontainer = document.getElementById('blogcontainer');

const blogArr = [
    {
        title: "What is Angular",
        content: "Angular is a web framework that empowers developers to build fast, reliable applications that users love."
    },
    {
        title: "JavaScript",
        content: "JavaScript is the Programming Language for the Web. JavaScript can update and change both HTML and CSS."
    }
];

function snackbar(msg, value) {
    Swal.fire({
        title: msg,
        icon: value,
        timer: 2000,
        showConfirmButton: false
    });
}

function onblogsubmit(eve) {
    eve.preventDefault();

    let blogObj = {
        title: titleControl.value.trim(),
        content: contentControl.value.trim()
    };

    createblog(blogObj);
}

function createblog(blog) {
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;

        if (!error) {
            blogArr.unshift(blog);
            fetchblog();
            snackbar("Blog Created Successfully!!!", "success");
        } else {
            snackbar("Something went wrong while creating blog", "error");
        }

    }, 1000);
}

function fetchblog() {
    setTimeout(() => {
        let error = Math.random() >= 0.2 ? false : true;

        if (!error) {
            createCards(blogArr);
        } else {
            snackbar("Something went wrong while fetching blogs", "error");
        }

    }, 500);
}

function createCards(arr) {
    let result = "";

    arr.forEach((blog) => {
        result += `
            <div class="card mb-3">
                <div class="card-header">
                    <h5 class="m-0">${blog.title}</h5>
                </div>
                <div class="card-body">
                    <p class="m-0">${blog.content}</p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-sm btn-outline-primary">Edit</button>
                    <button class="btn btn-sm btn-outline-danger">Remove</button>
                </div>
            </div>
        `;
    });

    blogcontainer.innerHTML = result;
    blogform.reset();
}

// Show initial blogs on page load
fetchblog();

// Submit event
blogform.addEventListener('submit', onblogsubmit);