// Data Management with JSON files
const fs = window.api?.fs || null;
const path = window.api?.path || null;

// Fallback to localStorage for browser testing
const useFileSystem = fs && path;

function getDataPath(key) {
    if (!useFileSystem) return null;
    return path.join(window.api.dataDir, `${key}.json`);
}

function getData(key) {
    if (useFileSystem) {
        try {
            const filePath = getDataPath(key);
            if (fs.existsSync(filePath)) {
                const data = fs.readFileSync(filePath, 'utf8');
                return JSON.parse(data);
            }
            return [];
        } catch (error) {
            console.error(`Error reading ${key}:`, error);
            return [];
        }
    } else {
        // Fallback to localStorage
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }
}

function saveData(key, data) {
    if (useFileSystem) {
        try {
            const filePath = getDataPath(key);
            // Ensure data directory exists
            const dir = path.dirname(filePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        } catch (error) {
            console.error(`Error saving ${key}:`, error);
        }
    } else {
        // Fallback to localStorage
        localStorage.setItem(key, JSON.stringify(data));
    }
}

function getNextId(key) {
    const items = getData(key);
    if (items.length === 0) return 1;
    return Math.max(...items.map(item => item.id)) + 1;
}

// Generate unique dog ID
function generateDogId() {
    const dogs = getData('dogs');
    const maxId = dogs.length > 0 ? Math.max(...dogs.map(d => {
        const match = d.dogId?.match(/BVD-(\d+)/);
        return match ? parseInt(match[1]) : 0;
    })) : 0;
    return `BVD-${String(maxId + 1).padStart(3, '0')}`;
}

// Calculate age from DOB
function calculateAge(dob) {
    if (!dob) return '';
    const birthDate = new Date(dob);
    const today = new Date();
    const ageInMonths = (today.getFullYear() - birthDate.getFullYear()) * 12 + (today.getMonth() - birthDate.getMonth());
    
    if (ageInMonths < 12) {
        return `${ageInMonths} month${ageInMonths !== 1 ? 's' : ''}`;
    } else {
        const years = Math.floor(ageInMonths / 12);
        const months = ageInMonths % 12;
        if (months === 0) {
            return `${years} year${years !== 1 ? 's' : ''}`;
        }
        return `${years} year${years !== 1 ? 's' : ''}, ${months} month${months !== 1 ? 's' : ''}`;
    }
}

// Common dog breeds list
const dogBreeds = [
    'Golden Doodle',
    'Labradoodle',
    'Aussiedoodle',
    'Bernedoodle',
    'Sheepadoodle',
    'Cavapoo',
    'Cockapoo',
    'Maltipoo',
    'Pomsky',
    'Goldendoodle',
    'Poodle',
    'Golden Retriever',
    'Labrador Retriever',
    'German Shepherd',
    'French Bulldog',
    'Bulldog',
    'Beagle',
    'Pomeranian',
    'Rottweiler',
    'Yorkshire Terrier',
    'Boxer',
    'Dachshund',
    'Siberian Husky',
    'Great Dane',
    'Doberman Pinscher',
    'Shih Tzu',
    'Australian Shepherd',
    'Miniature Schnauzer',
    'Pembroke Welsh Corgi',
    'Cavalier King Charles Spaniel',
    'Boston Terrier',
    'Havanese',
    'Pug',
    'Cocker Spaniel',
    'Vizsla',
    'Shetland Sheepdog',
    'Bernese Mountain Dog',
    'Mastiff',
    'Chihuahua',
    'Border Collie'
].sort();

// Initialize empty data if needed
function initializeSampleData() {
    if (getData('dogs').length === 0) {
        saveData('dogs', []);
    }

    if (getData('clients').length === 0) {
        saveData('clients', []);
    }

    if (getData('tasks').length === 0) {
        saveData('tasks', []);
    }

    if (getData('health').length === 0) {
        saveData('health', []);
    }

    if (getData('invoices').length === 0) {
        saveData('invoices', []);
    }
}

// Initialize data on first load
document.addEventListener('DOMContentLoaded', function() {
    initializeSampleData();
});

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Search/Filter functions
function searchTable(searchTerm, tableId) {
    const table = document.getElementById(tableId);
    if (!table) return;

    const rows = table.querySelectorAll('tbody tr');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
    });
}

function filterItems(searchTerm, containerClass) {
    const items = document.querySelectorAll('.' + containerClass);
    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
    });
}

// Setup breed autocomplete
function setupBreedAutocomplete(inputElement) {
    let currentFocus = -1;
    
    inputElement.addEventListener('input', function() {
        closeAllLists();
        if (!this.value) return;
        
        currentFocus = -1;
        const listDiv = document.createElement('div');
        listDiv.setAttribute('id', this.id + '-autocomplete-list');
        listDiv.setAttribute('class', 'autocomplete-items');
        this.parentNode.appendChild(listDiv);
        
        const val = this.value.toLowerCase();
        dogBreeds.forEach(breed => {
            if (breed.toLowerCase().includes(val)) {
                const itemDiv = document.createElement('div');
                const matchIndex = breed.toLowerCase().indexOf(val);
                itemDiv.innerHTML = breed.substr(0, matchIndex);
                itemDiv.innerHTML += '<strong>' + breed.substr(matchIndex, val.length) + '</strong>';
                itemDiv.innerHTML += breed.substr(matchIndex + val.length);
                itemDiv.innerHTML += '<input type="hidden" value="' + breed + '">';
                
                itemDiv.addEventListener('click', function() {
                    inputElement.value = this.getElementsByTagName('input')[0].value;
                    closeAllLists();
                });
                
                listDiv.appendChild(itemDiv);
            }
        });
    });
    
    inputElement.addEventListener('keydown', function(e) {
        let list = document.getElementById(this.id + '-autocomplete-list');
        if (list) list = list.getElementsByTagName('div');
        
        if (e.keyCode === 40) { // Down arrow
            currentFocus++;
            addActive(list);
        } else if (e.keyCode === 38) { // Up arrow
            currentFocus--;
            addActive(list);
        } else if (e.keyCode === 13) { // Enter
            e.preventDefault();
            if (currentFocus > -1 && list) {
                list[currentFocus].click();
            }
        }
    });
    
    function addActive(list) {
        if (!list) return;
        removeActive(list);
        if (currentFocus >= list.length) currentFocus = 0;
        if (currentFocus < 0) currentFocus = list.length - 1;
        list[currentFocus].classList.add('autocomplete-active');
    }
    
    function removeActive(list) {
        for (let i = 0; i < list.length; i++) {
            list[i].classList.remove('autocomplete-active');
        }
    }
    
    function closeAllLists(except) {
        const items = document.getElementsByClassName('autocomplete-items');
        for (let i = 0; i < items.length; i++) {
            if (except !== items[i] && except !== inputElement) {
                items[i].parentNode.removeChild(items[i]);
            }
        }
    }
    
    document.addEventListener('click', function(e) {
        closeAllLists(e.target);
    });
}