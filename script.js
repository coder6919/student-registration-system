// I need to wait for the entire HTML page to load before I can safely manipulate the elements.
// The 'DOMContentLoaded' event is perfect for this.
document.addEventListener('DOMContentLoaded', () => {

    // --- ELEMENT SELECTION ---
    // I'm grabbing all the HTML elements I'll need to work with.
    // It's good practice to get them all at the top.
    const form = document.getElementById('registration-form');
    const submitButton = document.getElementById('submit-button');
    const studentList = document.getElementById('student-list'); // This is the <tbody>
    const noRecordsMsg = document.getElementById('no-records');
    const clearButton = document.getElementById('clear-button');

    // Getting all the input fields from the form
    const studentNameInput = document.getElementById('student-name');
    const studentIdInput = document.getElementById('student-id');
    const emailIdInput = document.getElementById('email-id');
    const contactNoInput = document.getElementById('contact-no');
    const profilePicInput = document.getElementById('profile-pic');
    
    // --- STATE MANAGEMENT ---
    // This is my "source of truth". All student data will be stored in this array.
    // I'm initializing it by trying to get existing data from localStorage.
    let students = JSON.parse(localStorage.getItem('students')) || [];

    // This variable will keep track of the ID of the student I am currently editing.
    // If it's null, it means I'm adding a new student.
    let editingStudentId = null;
    
    // This will temporarily hold the base64 string of a newly uploaded profile picture.
    let newProfilePicBase64 = null;


    // --- FUNCTIONS ---

    /**
     * This is the main function for displaying the students in the table.
     * It clears the existing table and re-draws it based on the 'students' array.
     */
    const renderStudents = () => {
        // First, I'll clear out the current list to avoid duplicates.
        studentList.innerHTML = '';

        // If the students array is empty, I'll show the "No Records" message.
        if (students.length === 0) {
            noRecordsMsg.classList.remove('hidden');
        } else {
            // Otherwise, I'll make sure the message is hidden.
            noRecordsMsg.classList.add('hidden');
            
            // Now, I'll loop through each student object in my array.
            students.forEach(student => {
                // For each student, I create a new table row element (<tr>).
                const row = document.createElement('tr');
                row.className = 'hover:bg-gray-50'; // A nice hover effect for the rows.

                // Using a template literal to build the HTML for the row. This is cleaner.
                // I'm adding 'data-id' attributes to the buttons. This is super important
                // because it helps me know which student to edit or delete.
                row.innerHTML = `
                    <td class="table-data">
                        <img src="${student.profilePic || 'https://placehold.co/40x40/E2E8F0/4A5568?text=PIC'}" alt="Profile Picture" class="h-10 w-10 rounded-full object-cover">
                    </td>
                    <td class="table-data font-medium">${student.name}</td>
                    <td class="table-data">${student.id}</td>
                    <td class="table-data">${student.email}</td>
                    <td class="table-data">${student.contact}</td>
                    <td class="table-data space-x-2">
                        <button class="btn-icon btn-edit" data-id="${student.id}">Edit</button>
                        <button class="btn-icon btn-delete" data-id="${student.id}">Delete</button>
                    </td>
                `;
                // Finally, I append the newly created row to the table body.
                studentList.appendChild(row);
            });
        }
    };

    /**
     * This function saves the current 'students' array to the browser's localStorage.
     * I need to use JSON.stringify because localStorage can only store strings.
     */
    const saveToLocalStorage = () => {
        localStorage.setItem('students', JSON.stringify(students));
    };

    /**
     * Handles the form submission for both adding a new student and updating an existing one.
     */
    const handleFormSubmit = (event) => {
        // This is crucial to stop the page from reloading when the form is submitted.
        event.preventDefault();

        // I'm gathering all the values from the input fields and trimming any extra whitespace.
        const name = studentNameInput.value.trim();
        const id = studentIdInput.value.trim();
        const email = emailIdInput.value.trim();
        const contact = contactNoInput.value.trim();

        // --- INPUT VALIDATION ---
        // I need to make sure the user can't submit empty or invalid data.
        if (!name || !id || !email || !contact) {
            alert('Please fill out all fields.');
            return; // Stop the function if any field is empty.
        }
        if (!/^[a-zA-Z\s]+$/.test(name)) {
            alert('Name can only contain letters and spaces.');
            return;
        }
        if (!/^\d+$/.test(id)) {
            alert('Student ID must contain only numbers.');
            return;
        }
        if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        if (!/^\d{10,}$/.test(contact)) {
            alert('Contact number must be at least 10 digits long and contain only numbers.');
            return;
        }


        // Now, I check if I'm editing an existing student or adding a new one.
        if (editingStudentId) {
            // --- UPDATING AN EXISTING STUDENT ---
            // I find the student in the array that matches the ID I'm editing.
            const studentToUpdate = students.find(student => student.id === editingStudentId);
            if (studentToUpdate) {
                // I update their details with the new values from the form.
                studentToUpdate.name = name;
                studentToUpdate.email = email;
                studentToUpdate.contact = contact;
                // Only update the picture if a new one was uploaded.
                if (newProfilePicBase64) {
                    studentToUpdate.profilePic = newProfilePicBase64;
                }
                // The student ID should not be changed, so I don't update it here.
            }
        } else {
             // --- ADDING A NEW STUDENT ---
            // I need to check if a student with the same ID already exists.
            if (students.some(student => student.id === id)) {
                alert('A student with this ID already exists. Please use a unique ID.');
                return;
            }

            // I create a new student object with all the data.
            const newStudent = {
                name: name,
                id: id,
                email: email,
                contact: contact,
                profilePic: newProfilePicBase64 // This will be null if no pic was uploaded
            };
            // I add the new student object to the beginning of my array using unshift.
            students.unshift(newStudent);
        }

        // After adding or updating, I save the array to localStorage.
        saveToLocalStorage();
        // I re-render the table to show the changes.
        renderStudents();
        // And finally, I reset the form to its default state.
        resetForm();
    };
    
    /**
     * This function prepares the form for editing a student's record.
     */
    const startEditing = (id) => {
        // I find the student object from the array using their ID.
        const studentToEdit = students.find(student => student.id === id);
        if (!studentToEdit) return; // Just in case something goes wrong.

        // I populate the form fields with the data of the student to be edited.
        studentNameInput.value = studentToEdit.name;
        studentIdInput.value = studentToEdit.id;
        emailIdInput.value = studentToEdit.email;
        contactNoInput.value = studentToEdit.contact;

        // I'll disable the Student ID field because it shouldn't be changed.
        studentIdInput.disabled = true;

        // I update my state variable to know which student I'm editing.
        editingStudentId = id;
        
        // I change the submit button's text to "Update" to make it clear to the user.
        submitButton.textContent = 'Update Student';
        submitButton.classList.remove('btn-primary');
        submitButton.classList.add('bg-green-600', 'hover:bg-green-700', 'focus:ring-green-500');
    };
    
    /**
     * Deletes a student from the system.
     */
    const deleteStudent = (id) => {
        // A confirmation dialog is good practice before deleting something permanently.
        if (confirm('Are you sure you want to delete this record?')) {
            // I use the filter method to create a new array that excludes the student to be deleted.
            students = students.filter(student => student.id !== id);
            // I save the updated array to localStorage.
            saveToLocalStorage();
            // I re-render the table to reflect the deletion.
            renderStudents();
             // If I was editing the student I just deleted, I should reset the form.
            if (editingStudentId === id) {
                resetForm();
            }
        }
    };
    
    /**
     * Resets the form and all state variables related to editing.
     */
    const resetForm = () => {
        form.reset(); // This clears all form fields.
        studentIdInput.disabled = false; // Re-enable the ID field.
        editingStudentId = null; // Reset the editing state.
        newProfilePicBase64 = null; // Clear the temporary image data.

        // Change the button back to its original state.
        submitButton.textContent = 'Register Student';
        submitButton.classList.remove('bg-green-600', 'hover:bg-green-700', 'focus:ring-green-500');
        submitButton.classList.add('btn-primary');
    };

    /**
     * This function handles the file input. It reads the selected image
     * and converts it into a Base64 string, which can be stored in localStorage.
     */
    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // The FileReader API is built into the browser for reading files.
        const reader = new FileReader();
        
        // This event fires when the file has been successfully read.
        reader.onload = (e) => {
            // The result is the Base64 string of the image.
            newProfilePicBase64 = e.target.result;
        };
        
        // This starts the process of reading the file.
        reader.readAsDataURL(file);
    };


    // --- EVENT LISTENERS ---
    // I need to listen for events to make the page interactive.

    // 1. Listen for the form submission.
    form.addEventListener('submit', handleFormSubmit);

    // 2. Listen for clicks on the "Clear" button.
    clearButton.addEventListener('click', resetForm);

    // 3. Listen for changes in the file input for the profile picture.
    profilePicInput.addEventListener('change', handleImageUpload);
    
    // 4. Using Event Delegation for Edit and Delete buttons.
    // Instead of adding a listener to every button, I'll add one to the table body.
    // This is much more efficient, especially with many students.
    studentList.addEventListener('click', (event) => {
        // I check if the clicked element has the 'btn-edit' class.
        if (event.target.classList.contains('btn-edit')) {
            const id = event.target.dataset.id; // I get the ID from the 'data-id' attribute.
            startEditing(id);
            // I'll scroll to the top so the user can see the form they're editing.
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // I check if the clicked element has the 'btn-delete' class.
        if (event.target.classList.contains('btn-delete')) {
            const id = event.target.dataset.id; // Get the ID.
            deleteStudent(id);
        }
    });


    // --- INITIALIZATION ---
    // This is the first thing that runs when the script loads.
    // I'll call renderStudents() to display any data that was saved in localStorage.
    renderStudents();
});

