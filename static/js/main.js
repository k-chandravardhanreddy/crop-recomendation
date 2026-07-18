// Enhanced Javascript for AgriPredict AI

document.addEventListener('DOMContentLoaded', function() {
    // 1. Theme Toggle Controller
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeIcon) themeIcon.className = 'fas fa-sun';
    } else {
        document.body.classList.remove('dark-theme');
        if (themeIcon) themeIcon.className = 'fas fa-moon';
    }
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            if (themeIcon) {
                themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
            }
            if (typeof updateChartsTheme === 'function') {
                updateChartsTheme(isDark);
            }
        });
    }


    // 2. Weather Fetch AJAX Integration
    const btnFetchWeather = document.getElementById('btnFetchWeather');
    const weatherCityInput = document.getElementById('weatherCityInput');
    const weatherSpinner = document.getElementById('weatherSpinner');
    
    if (btnFetchWeather && weatherCityInput) {
        btnFetchWeather.addEventListener('click', function() {
            const city = weatherCityInput.value.trim();
            if (!city) {
                showNotification('warning', 'City Needed', 'Please type in a city name before searching.');
                return;
            }
            
            // Show Spinner
            if (weatherSpinner) weatherSpinner.style.display = 'inline-block';
            btnFetchWeather.disabled = true;
            
            fetch(`/fetch-weather?city=${encodeURIComponent(city)}`)
            .then(response => {
                if (!response.ok) throw new Error('City weather search failed.');
                return response.json();
            })
            .then(data => {
                if (weatherSpinner) weatherSpinner.style.display = 'none';
                btnFetchWeather.disabled = false;
                
                if (data.success) {
                    // Populate climate inputs
                    document.getElementById('temperature').value = data.temperature;
                    document.getElementById('humidity').value = data.humidity;
                    document.getElementById('rainfall').value = data.rainfall;
                    
                    showNotification('success', 'Weather Fetched', `Auto-filled climate for ${data.city_name} (scaled precipitation).`);
                } else {
                    showNotification('danger', 'Weather Error', data.error || 'Failed to gather weather.');
                }
            })
            .catch(error => {
                if (weatherSpinner) weatherSpinner.style.display = 'none';
                btnFetchWeather.disabled = false;
                showNotification('danger', 'Weather Error', 'Could not retrieve coordinates. Check connection.');
                console.error(error);
            });
        });
    }

    // 3. Soil Report OCR Uploader
    const soilReportFile = document.getElementById('soilReportFile');
    const btnUploadReport = document.getElementById('btnUploadReport');
    const ocrSpinner = document.getElementById('ocrSpinner');
    
    if (btnUploadReport && soilReportFile) {
        btnUploadReport.addEventListener('click', function() {
            const file = soilReportFile.files[0];
            if (!file) {
                showNotification('warning', 'File Required', 'Please select a soil certificate PDF/Image first.');
                return;
            }
            
            const formData = new FormData();
            formData.append('file', file);
            
            if (ocrSpinner) ocrSpinner.style.display = 'inline-block';
            btnUploadReport.disabled = true;
            
            fetch('/extract-soil-report', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if (!response.ok) throw new Error('Report extraction failed.');
                return response.json();
            })
            .then(data => {
                if (ocrSpinner) ocrSpinner.style.display = 'none';
                btnUploadReport.disabled = false;
                
                if (data.success) {
                    document.getElementById('nitrogen').value = data.data.N;
                    document.getElementById('phosphorus').value = data.data.P;
                    document.getElementById('potassium').value = data.data.K;
                    document.getElementById('ph').value = data.data.ph;
                    
                    showNotification('success', 'OCR Extracted', data.message || 'Parameters written to fields.');
                } else {
                    showNotification('danger', 'Extraction Error', data.error || 'Failed to extract values.');
                }
            })
            .catch(error => {
                if (ocrSpinner) ocrSpinner.style.display = 'none';
                btnUploadReport.disabled = false;
                showNotification('danger', 'OCR Fail', 'Connection failed or binary parser crashed.');
                console.error(error);
            });
        });
    }

    // 4. Recommendation Form Submission
    const recommendForm = document.getElementById('recommendForm');
    const aiLoadingOverlay = document.getElementById('aiLoadingOverlay');
    
    if (recommendForm) {
        recommendForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!recommendForm.checkValidity()) {
                e.stopPropagation();
                recommendForm.classList.add('was-validated');
                showNotification('warning', 'Invalid Parameters', 'Correct the flagged input values.');
                return;
            }
            
            recommendForm.classList.add('was-validated');
            
            const formData = {
                N: parseFloat(document.getElementById('nitrogen').value),
                P: parseFloat(document.getElementById('phosphorus').value),
                K: parseFloat(document.getElementById('potassium').value),
                temperature: parseFloat(document.getElementById('temperature').value),
                humidity: parseFloat(document.getElementById('humidity').value),
                ph: parseFloat(document.getElementById('ph').value),
                rainfall: parseFloat(document.getElementById('rainfall').value)
            };
            
            if (aiLoadingOverlay) aiLoadingOverlay.style.display = 'flex';
            
            fetch('/recommend', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(formData)
            })
            .then(response => {
                if (!response.ok) throw new Error('Recommendation submission failed.');
                return response.json();
            })
            .then(data => {
                if (data.success) {
                    showNotification('success', 'Crop Predicted', `${data.crop_name} is the optimal choice.`);
                    // Immediately redirect to the Crop Details page of the predicted crop
                    window.location.href = '/crop-details/' + encodeURIComponent(data.crop_name);
                } else {
                    if (aiLoadingOverlay) aiLoadingOverlay.style.display = 'none';
                    showNotification('danger', 'Model Failure', data.error || 'Prediction failed.');
                }
            })
            .catch(error => {
                if (aiLoadingOverlay) aiLoadingOverlay.style.display = 'none';
                showNotification('danger', 'Connection Error', 'Backend server unreachable. Make sure app.py is active.');
                console.error(error);
            });
        });
    }

    // 5. Contact Feedback Form (AJAX backend validation submission)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!contactForm.checkValidity()) {
                e.stopPropagation();
                contactForm.classList.add('was-validated');
                return;
            }
            
            contactForm.classList.add('was-validated');
            
            const formData = new URLSearchParams();
            formData.append('name', document.getElementById('contactName').value);
            formData.append('email', document.getElementById('contactEmail').value);
            formData.append('subject', document.getElementById('contactSubject').value);
            formData.append('message', document.getElementById('contactMessage').value);
            
            fetch('/contact-submit', {
                method: 'POST',
                headers: {'Content-Type': 'application/x-www-form-urlencoded'},
                body: formData
            })
            .then(response => {
                if (!response.ok) throw new Error('Feedback submit failed.');
                return response.json();
            })
            .then(data => {
                if (data.success) {
                    showNotification('success', 'Message Logged', data.message || 'Feedback saved and forward logs sent.');
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                } else {
                    showNotification('danger', 'Inquiry Error', data.error || 'Could not log feedback.');
                }
            })
            .catch(error => {
                showNotification('danger', 'Inquiry Failure', 'Connection failed while submitting message.');
                console.error(error);
            });
        });
    }

    // 6. History Table Actions & Filters
    const historySearch = document.getElementById('historySearch');
    const filterCrop = document.getElementById('filterCrop');
    
    function applyHistoryFilters() {
        const query = historySearch ? historySearch.value.toLowerCase() : '';
        const selectedCrop = filterCrop ? filterCrop.value.toLowerCase() : '';
        const rows = document.querySelectorAll('#historyTable tbody tr');
        
        rows.forEach(row => {
            if (row.classList.contains('no-records-row')) return;
            
            const text = row.innerText.toLowerCase();
            const cropNameAttr = row.getAttribute('data-crop-name') || '';
            const matchSearch = text.includes(query);
            const matchCrop = !selectedCrop || cropNameAttr.toLowerCase() === selectedCrop;
            
            if (matchSearch && matchCrop) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }
    
    if (historySearch) {
        historySearch.addEventListener('keyup', applyHistoryFilters);
    }
    if (filterCrop) {
        filterCrop.addEventListener('change', applyHistoryFilters);
    }

    // Delete Event Bindings on History list
    const historyTable = document.getElementById('historyTable');
    if (historyTable) {
        historyTable.addEventListener('click', function(e) {
            const deleteBtn = e.target.closest('.btn-delete-record');
            if (!deleteBtn) return;
            
            const predId = deleteBtn.getAttribute('data-id');
            if (!predId) return;
            
            if (!confirm('Are you sure you want to permanently delete this soil analysis record?')) {
                return;
            }
            
            fetch(`/delete-prediction/${predId}`, {
                method: 'POST'
            })
            .then(response => {
                if (!response.ok) throw new Error('Deletion failed.');
                return response.json();
            })
            .then(data => {
                if (data.success) {
                    const row = deleteBtn.closest('tr');
                    row.remove();
                    showNotification('success', 'Record Deleted', 'Database prediction entry removed.');
                    
                    // If no rows remain (excluding potential blank row notices), reload table
                    const remainingRows = document.querySelectorAll('#historyTable tbody tr');
                    if (remainingRows.length === 0) {
                        window.location.reload();
                    }
                } else {
                    showNotification('danger', 'Deletion Error', data.error || 'Could not delete record.');
                }
            })
            .catch(error => {
                showNotification('danger', 'Delete Fail', 'Could not delete prediction. Check connection.');
                console.error(error);
            });
        });
    }

    // 7. Global toast notification creator
    function showNotification(type, title, message) {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) return;
        
        const toastId = 'toast_' + Date.now();
        const toastHtml = `
            <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true" data-bs-delay="4000">
                <div class="toast-header d-flex justify-content-between align-items-center">
                    <strong class="me-auto text-capitalize"><i class="fas ${type === 'success' ? 'fa-check-circle text-success' : type === 'warning' ? 'fa-exclamation-triangle text-warning' : 'fa-times-circle text-danger'} me-2"></i>${title}</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
                <div class="toast-body">
                    ${message}
                </div>
            </div>
        `;
        
        toastContainer.insertAdjacentHTML('beforeend', toastHtml);
        const toastElement = document.getElementById(toastId);
        const toast = new bootstrap.Toast(toastElement);
        toast.show();
        
        toastElement.addEventListener('hidden.bs.toast', function() {
            toastElement.remove();
        });
    }

    // 8. Dynamic Navbar Logout Controller
    const btnConfirmLogoutYes = document.getElementById('btnConfirmLogoutYes');
    if (btnConfirmLogoutYes) {
        btnConfirmLogoutYes.addEventListener('click', function() {
            localStorage.removeItem('registered_user');
            window.location.href = "/";
        });
    }
});
