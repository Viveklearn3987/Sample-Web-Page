// Automated Evaluation Data Pool matching Revised Bloom's Taxonomy Level K4 (Analyze)
const analysisAssessmentData = [
    {
        id: 1,
        question: "An ESP32-based sensor node operates reliably on a test bench but experiences spontaneous resets immediately when an external 5V inductive relay coil toggles. Analysis of the reset logs indicates a Power-On Reset condition. Select the structural flaw causing this behavior.",
        options: [
            "Electromagnetic interference radiating directly into the internal step-up clock multiplier circuitry.",
            "The inductive relay coil draws a transient high current during activation, inducing a voltage drop below the brownout detection threshold of the microcontroller.",
            "The microcontroller firmware enters an unhandled interrupt service routine vector stack error upon pin toggle.",
            "Improper configuration of internal pull-up registers on the GPIO pin driving the relay switch transistor base."
        ],
        correct: 1
    },
    {
        id: 2,
        question: "An I2C sensor array connected over a 2-meter shielded cable fails to establish reliable communication at a clock frequency of 400kHz. Inspection with an oscilloscope reveals highly rounded rising edges on both SDA and SCL paths. Analyze the diagnostic data to identify the corrective adjustment.",
        options: [
            "The pull-up resistor values on the lines are too high, interacting with the line capacitance to create an excessive RC time constant.",
            "The I2C bus master needs to implement clock stretching to decrease the overall data transmission speed.",
            "The voltage level of the logic lines must be increased to override high-frequency environmental noise elements.",
            "The system requires an active low-pass filtering stage to stabilize fluctuating data signals."
        ],
        correct: 0
    },
    {
        id: 3,
        question: "An ISR handles edge-triggered inputs from an industrial optical encoder. During high-velocity rotation intervals, the system executes a Watchdog Timer reset. The execution loop of the ISR copies 64 bytes of incoming payload data to a flash sector backup routine. Determine the architectural programming bug.",
        options: [
            "A priority inversion anomaly occurs because the encoder overrides the communication bus tasks.",
            "The firmware fails to clear the pending hardware interrupt flag before leaving the execution frame.",
            "The execution time of the ISR exceeds the watchdog reset window because it contains blocking, non-deterministic operations.",
            "The hardware stack pointer overflows due to recursive calls initiated inside the primary tracking application loop."
        ],
        correct: 2
    },
    {
        id: 4,
        question: "An IoT asset monitoring node powered by a lithium-thionyl chloride battery drains its power reserve within days instead of the projected two-year lifespan. The microcontroller is configured to enter its lowest deep-sleep power state between hourly readings. Analyze the underlying operational failure.",
        options: [
            "Floating input pins left unconfigured continue to oscillate internally, generating excessive dynamic leakage currents.",
            "The internal brownout detection sub-circuitry consumes more current when running in low-power modes.",
            "The high-frequency crystal oscillator remains active due to an error in the sleep configuration register bitmask.",
            "The dynamic memory heap allocator fails to free variables before transition sequences."
        ],
        correct: 0
    },
    {
        id: 5,
        question: "A FreeRTOS real-time architecture schedules two distinct processing structures. Task A is a high-priority routine managing network payload processing. Task B is a low-priority routine executing routine analog sensor samples. Testing shows that Task B never executes, resulting in complete data starvation. Identify the structural flaw in Task A.",
        options: [
            "Task A does not utilize a mutex structure when interacting with shared system resources.",
            "Task A runs an infinite processing loop without entering a blocked or yielding state via a delay mechanism.",
            "Task A is assigned a stack space that overlaps with the system heap architecture.",
            "Task A lacks sufficient priority allocation to trigger runtime scheduling execution ticks."
        ],
        correct: 1
    },
    {
        id: 6,
        question: "An SPI-based flash memory chip transfers clear, accurate byte arrays when clocked at a frequency of 1MHz, but returns entirely corrupted bit sequences when clocked at a frequency of 20MHz. Analysis of the PCB trace routing reveals long parallel signal lines lacking ground planes. Identify the primary cause of high-frequency data corruption.",
        options: [
            "Signal reflection and crosstalk caused by track inductance and trace-to-trace capacitive coupling.",
            "An unexpected phase shift in the MISO signal caused by internal gate propagation delay limitations.",
            "The SPI slave device automatically shifts to a 3-wire operational mode at high frequencies.",
            "The microcontroller cannot process incoming data buffers fast enough, causing FIFO overrun errors."
        ],
        correct: 0
    },
    {
        id: 7,
        question: "An edge computing gateway connects to a remote MQTT cloud broker via a cellular modem interface. The gateway repeatedly drops its connection and reconnects every 30 seconds. The broker logs denote a duplicate connection disconnect exception for each occurrence. Deduce the system condition.",
        options: [
            "The cellular network latency exceeds the maximum permitted MQTT keep-alive timeout threshold window.",
            "Two unique gateway units are active on the network using identical Client Identifier strings simultaneously.",
            "The gateway firmware fails to respond to incoming ping requests generated by the host network.",
            "The TCP payload packet length exceeds the maximum buffer space specified in the broker rules configuration."
        ],
        correct: 1
    },
    {
        id: 8,
        question: "An embedded microcontroller reads a high-precision 12-bit analog sensor channel. When a nearby LoRa radio module starts transmission sequences, the analog digital converter values fluctuate wildly across a broad 100-LSB range. Reviewing the hardware schematic reveals shared routing for the analog and digital ground traces. Analyze the cause.",
        options: [
            "High-frequency digital return currents create fluctuating potential drops across the shared ground path resistance.",
            "The LoRa transmitter output induces a permanent magnetic shift in the internal analog reference voltage circuitry.",
            "The analog input impedance drops below the operational threshold during radio power peaks.",
            "The ADC module clock undergoes clock jitter due to electromagnetic interference on the system crystal pins."
        ],
        correct: 0
    },
    {
        id: 9,
        question: "An industrial environmental monitoring hub crashes with an out-of-memory exception exactly 48 hours after activation. The software parses complex JSON strings from edge sensors, extracts data values, and stores them in static structures. Determine the specific source of memory degradation.",
        options: [
            "The application code utilizes dynamic heap allocation to process incoming strings but fails to call free() on the generated objects.",
            "The stack framework grows down into the global variable segment because of nested function executions.",
            "The hardware flash memory experiences a read wear-out condition caused by frequent reads.",
            "The processing variables exceed their bounds, overwriting adjacent register configurations."
        ],
        correct: 0
    },
    {
        id: 10,
        question: "Two asynchronous processing threads share access to a globally accessible structure tracking system logs. Occasionally, data values are written corruptly when both threads try to update the structure simultaneously. Analyze the properties of the execution conflict to find the most suitable synchronization mechanism.",
        options: [
            "A counting semaphore configuration to regulate concurrent read access across multiple data targets.",
            "An asynchronous signal callback to sequence step-by-step thread executions.",
            "A binary mutex lock ensuring exclusive thread access to the critical section during update operations.",
            "An external hardware timer interrupt used to delay data tracking intervals."
        ],
        correct: 2
    },
    {
        id: 11,
        question: "A high-performance ARM Cortex-M7 system uses Direct Memory Access (DMA) to shift incoming network data packets to an internal RAM array. When the core CPU tries to read the contents of this array, it intermittently retrieves stale data rather than the updated network packet. Analyze the architectural memory discrepancy.",
        options: [
            "The DMA controller operates at a distinct clock speed relative to the internal system bus.",
            "The CPU accesses stale data from its data cache because the cache was not invalidated after the DMA transfer updated the underlying RAM.",
            "The memory protection unit restricts data access to processing cores during DMA activity.",
            "The bus matrix prioritizes CPU requests over concurrent data operations."
        ],
        correct: 1
    },
    {
        id: 12,
        question: "A FreeRTOS task responsible for mathematical calculation operations triggers a HardFault exception. Diagnostic examination reveals that the failure consistently occurs when processing large multidimensional arrays declared locally within the calculation function scope. Identify the cause.",
        options: [
            "The local multidimensional arrays exceed the stack space allocated to that specific task during system initialization.",
            "The variables are automatically assigned to non-executable memory regions by the link script.",
            "The system compiler prevents the allocation of multidimensional arrays inside RTOS environments.",
            "The allocation of local pointers disrupts the internal tracking structures of the heap allocator."
        ],
        correct: 0
    },
    {
        id: 13,
        question: "An edge gateway device transfers sensor logs to a cloud storage endpoint using synchronous HTTP POST requests. As additional edge nodes are connected to the network, the gateway begins dropping incoming data packets from local sensors. Analyze the system operational bottleneck.",
        options: [
            "The local flash storage read speeds limit data processing throughput.",
            "Synchronous, blocking cloud API connections prevent the execution of concurrent local sensor polling loops.",
            "The hardware network interface card drops packet frames due to half-duplex routing mismatches.",
            "The network bandwidth allocation is insufficient to process basic HTTP text headers."
        ],
        correct: 1
    },
    {
        id: 14,
        question: "An Over-The-Air (OTA) firmware upgrade mechanism completes downloading a fresh code image to an IoT device over a secure TLS link. However, during the bootloader verification phase at 99% completion, the system rejects the update and rolls back to the previous image. Analyze the failure point.",
        options: [
            "The downloaded firmware binary failed the cryptographic checksum or signature verification check.",
            "The network connection disconnected prematurely during the final packet acknowledgment phase.",
            "The bootloader lacks the necessary hardware access privileges to read the primary flash sectors.",
            "The internal storage configuration cannot handle files that span multiple flash memory sectors."
        ],
        correct: 0
    },
    {
        id: 15,
        question: "An input pin configured with an internal pull-up resistor is wired to an external limit switch in an industrial facility. Although the switch remains open, the microcontroller intermittently records false logic LOW inputs when nearby heavy factory machinery cycles on. Analyze the root cause.",
        options: [
            "The internal pull-up resistance value is too weak to counter heavy electromagnetic fields induced in the long switch wires.",
            "The input pin automatically flips its internal configuration to an analog input mode when subjected to noise.",
            "The switch contacts undergo mechanical oxidation, altering operational resistance boundaries.",
            "The microprocessor suffers from high thermal dissipation when nearby systems switch on."
        ],
        correct: 0
    }
];

// Application Runtime State Machine
let stateTargetRole = 'student';
let runtimeActiveUser = null;
let countdownReference = null;
let runtimeSecondsRemaining = 1200; // 20 Minutes standard allocation
let domainTopicMemory = [
    "Embedded Systems Architecture", 
    "IoT Protocols and Edge Computing", 
    "Low Power Firmware Strategies"
];

// Document Structural Mount Configuration
document.addEventListener("DOMContentLoaded", () => {
    initializeStorageContext();
    populateAssessmentTopics();
});

function initializeStorageContext() {
    if (!localStorage.getItem('assessment_topics')) {
        localStorage.setItem('assessment_topics', JSON.stringify(domainTopicMemory));
    } else {
        domainTopicMemory = JSON.parse(localStorage.getItem('assessment_topics'));
    }
    if (!localStorage.getItem('assessment_records')) {
        localStorage.setItem('assessment_records', JSON.stringify([]));
    }
}

function populateAssessmentTopics() {
    const selectorElement = document.getElementById('assessment-topic-selection');
    if (!selectorElement) return;
    
    selectorElement.innerHTML = '';
    domainTopicMemory.forEach(topicName => {
        const structuralOption = document.createElement('option');
        structuralOption.value = topicName;
        structuralOption.textContent = topicName;
        selectorElement.appendChild(structuralOption);
    });
}

function switchView(targetViewId) {
    document.querySelectorAll('.view-section').forEach(viewContainer => {
        viewContainer.classList.remove('active-view');
    });
    
    const operationalView = document.getElementById(targetViewId);
    if (operationalView) {
        operationalView.classList.add('active-view');
    }
    
    if (targetViewId !== 'quiz-view') {
        document.getElementById('global-timer-banner').style.display = 'none';
    }
}

function openAuth(selectedRole) {
    stateTargetRole = selectedRole;
    document.getElementById('auth-view-title').textContent = selectedRole === 'admin' ? 'Administrative Access Gateway' : 'Student Access Gateway';
    document.getElementById('auth-credential-error').style.display = 'none';
    document.getElementById('auth-form').reset();
    switchView('auth-view');
}

function executeAuthentication(event) {
    event.preventDefault();
    const identityField = document.getElementById('auth-username').value.trim();
    const passwordField = document.getElementById('auth-password').value.trim();
    const notificationElement = document.getElementById('auth-credential-error');

    if (stateTargetRole === 'admin') {
        if (identityField === 'admin' && passwordField === 'admin123') {
            runtimeActiveUser = { name: 'System Administrator', role: 'admin' };
            notificationElement.style.display = 'none';
            generateAdminMetricsView();
            switchView('admin-dashboard-view');
        } else {
            notificationElement.style.display = 'block';
        }
    } else {
        if (identityField.toLowerCase() === 'student' && passwordField === 'student123') {
            runtimeActiveUser = { name: 'Student Candidate', role: 'student' };
            notificationElement.style.display = 'none';
            switchView('profile-view');
        } else {
            notificationElement.style.display = 'block';
        }
    }
}

function publishCustomTopic() {
    const fieldInput = document.getElementById('new-topic-entry');
    const freshTopicName = fieldInput.value.trim();
    if (!freshTopicName) return;

    domainTopicMemory.push(freshTopicName);
    localStorage.setItem('assessment_topics', JSON.stringify(domainTopicMemory));
    populateAssessmentTopics();
    fieldInput.value = '';
    alert('A new assessment domain has been successfully added to the system');
}

function initializeAssessmentCycle(event) {
    event.preventDefault();
    
    runtimeActiveUser.fullName = document.getElementById('student-fullname').value.trim();
    runtimeActiveUser.rollNumber = document.getElementById('student-rollno').value.trim();
    runtimeActiveUser.academicDetails = document.getElementById('student-demographics').value.trim();
    runtimeActiveUser.selectedTopic = document.getElementById('assessment-topic-selection').value;

    document.getElementById('active-quiz-title').textContent = runtimeActiveUser.selectedTopic;
    buildQuizLayout();
    
    runtimeSecondsRemaining = 1200;
    const trackingBanner = document.getElementById('global-timer-banner');
    trackingBanner.style.display = 'block';
    refreshClockInterface();

    countdownReference = setInterval(() => {
        runtimeSecondsRemaining--;
        refreshClockInterface();
        if (runtimeSecondsRemaining <= 0) {
            clearInterval(countdownReference);
            alert('The allocated examination time has expired. Automating submission sequence.');
            processAssessmentCommit();
        }
    }, 1000);

    switchView('quiz-view');
}

function refreshClockInterface() {
    const functionalMinutes = Math.floor(runtimeSecondsRemaining / 60);
    const functionalSeconds = runtimeSecondsRemaining % 60;
    const strictSecondsDisplay = functionalSeconds < 10 ? '0' + functionalSeconds : functionalSeconds;
    const strictMinutesDisplay = functionalMinutes < 10 ? '0' + functionalMinutes : functionalMinutes;
    document.getElementById('countdown-clock').textContent = strictMinutesDisplay + ':' + strictSecondsDisplay;
}

function buildQuizLayout() {
    const layoutContainer = document.getElementById('dynamic-assessment-questions');
    layoutContainer.innerHTML = '';

    analysisAssessmentData.forEach((questionObject, structuralIndex) => {
        const baseBlock = document.createElement('div');
        baseBlock.className = 'evaluation-block';

        const promptTitle = document.createElement('div');
        promptTitle.className = 'evaluation-prompt';
        promptTitle.textContent = (structuralIndex + 1) + '. ' + questionObject.question;
        baseBlock.appendChild(promptTitle);

        questionObject.options.forEach((optionString, arrayIndex) => {
            const containerLabel = document.createElement('label');
            containerLabel.className = 'option-container-label';

            const operationalRadio = document.createElement('input');
            operationalRadio.type = 'radio';
            operationalRadio.name = 'question-' + questionObject.id;
            operationalRadio.value = arrayIndex;
            operationalRadio.required = true;

            const textWrapper = document.createElement('span');
            textWrapper.textContent = optionString;

            containerLabel.appendChild(operationalRadio);
            containerLabel.appendChild(textWrapper);
            baseBlock.appendChild(containerLabel);
        });

        layoutContainer.appendChild(baseBlock);
    });
}

function processAssessmentCommit(event) {
    if (event) event.preventDefault();
    clearInterval(countdownReference);
    document.getElementById('global-timer-banner').style.display = 'none';

    let runningScoreSum = 0;
    const resolutionBreakdown = [];

    analysisAssessmentData.forEach((questionNode) => {
        const dynamicSelection = document.querySelector('input[name="question-' + questionNode.id + '"]:checked');
        const processingSelectionValue = dynamicSelection ? parseInt(dynamicSelection.value) : -1;
        const validationStatus = processingSelectionValue === questionNode.correct;

        if (validationStatus) runningScoreSum++;

        resolutionBreakdown.push({
            questionId: questionNode.id,
            questionText: questionNode.question,
            selectedOption: processingSelectionValue >= 0 ? questionNode.options[processingSelectionValue] : "No Answer provided",
            correctOption: questionNode.options[questionNode.correct],
            status: validationStatus
        });
    });

    const standardPercentage = ((runningScoreSum / analysisAssessmentData.length) * 100).toFixed(1);
    const stateOutcomePassed = runningScoreSum >= 8; 

    const databaseTelemetryRecord = {
        id: Date.now(),
        name: runtimeActiveUser.fullName,
        rollNumber: runtimeActiveUser.rollNumber,
        academicDetails: runtimeActiveUser.academicDetails,
        topic: runtimeActiveUser.selectedTopic,
        score: runningScoreSum,
        total: analysisAssessmentData.length,
        percentage: standardPercentage,
        status: stateOutcomePassed ? 'PASS' : 'FAIL'
    };

    const storageArrayContext = JSON.parse(localStorage.getItem('assessment_records')) || [];
    storageArrayContext.push(databaseTelemetryRecord);
    localStorage.setItem('assessment_records', JSON.stringify(storageArrayContext));

    generateStudentMetricsView(databaseTelemetryRecord, resolutionBreakdown);
    switchView('student-dashboard-view');
}

function generateStudentMetricsView(telemetryRecord, listBreakdown) {
    const summaryHeader = document.getElementById('student-summary-telemetry');
    summaryHeader.textContent = telemetryRecord.name + ' (' + telemetryRecord.rollNumber + '), your score is ' + telemetryRecord.score + ' out of ' + telemetryRecord.total + ' (' + telemetryRecord.percentage + '%). Evaluation output ' + telemetryRecord.status;

    const displayContainer = document.getElementById('student-breakdown-list');
    displayContainer.innerHTML = '';

    listBreakdown.forEach((evaluationItem, trackingIndex) => {
        const structuralTelemetryCard = document.createElement('div');
        structuralTelemetryCard.className = 'telemetry-card ' + (evaluationItem.status ? 'pass-state' : 'fail-state');

        const identityLabel = document.createElement('p');
        identityLabel.style.fontWeight = '600';
        identityLabel.textContent = 'Question ' + (trackingIndex + 1) + ' Evaluation';
        structuralTelemetryCard.appendChild(identityLabel);

        const promptText = document.createElement('p');
        promptText.textContent = evaluationItem.questionText;
        structuralTelemetryCard.appendChild(promptText);

        const candidateChoice = document.createElement('p');
        candidateChoice.textContent = 'Selected Choice: ' + evaluationItem.selectedOption;
        candidateChoice.style.color = evaluationItem.status ? 'var(--success-color)' : 'var(--alert-color)';
        structuralTelemetryCard.appendChild(candidateChoice);

        if (!evaluationItem.status) {
            const explicitCorrectionField = document.createElement('p');
            explicitCorrectionField.textContent = 'Verified Correct Architecture Option: ' + evaluationItem.correctOption;
            explicitCorrectionField.style.color = 'var(--success-color)';
            structuralTelemetryCard.appendChild(explicitCorrectionField);
        }

        displayContainer.appendChild(structuralTelemetryCard);
    });
}

function generateAdminMetricsView() {
    const processingTargetList = document.getElementById('admin-records-list');
    processingTargetList.innerHTML = '';

    const persistentRecords = JSON.parse(localStorage.getItem('assessment_records')) || [];

    if (persistentRecords.length === 0) {
        processingTargetList.innerHTML = '<p>No student submission profiles recorded in the database context.</p>';
        return;
    }

    persistentRecords.forEach(dataLog => {
        const layoutCard = document.createElement('div');
        layoutCard.className = 'telemetry-card ' + (dataLog.status === 'PASS' ? 'pass-state' : 'fail-state');

        const candidateNameBlock = document.createElement('p');
        candidateNameBlock.style.fontWeight = '600';
        candidateNameBlock.textContent = 'Candidate Name: ' + dataLog.name;
        layoutCard.appendChild(candidateNameBlock);

        const registrationIdentityBlock = document.createElement('p');
        registrationIdentityBlock.textContent = 'Roll Number Identification: ' + dataLog.rollNumber;
        layoutCard.appendChild(registrationIdentityBlock);

        const groupDemographicsBlock = document.createElement('p');
        groupDemographicsBlock.textContent = 'Academic Demographic Group: ' + dataLog.academicDetails;
        layoutCard.appendChild(groupDemographicsBlock);

        const targetDomainBlock = document.createElement('p');
        targetDomainBlock.textContent = 'Evaluated Technical Domain: ' + dataLog.topic;
        layoutCard.appendChild(targetDomainBlock);

        const performanceTelemetryBlock = document.createElement('p');
        performanceTelemetryBlock.textContent = 'Achieved Score Status: ' + dataLog.score + '/' + dataLog.total + ' (' + dataLog.percentage + '%) - Evaluation Output: ' + dataLog.status;
        performanceTelemetryBlock.style.fontWeight = '600';
        performanceTelemetryBlock.style.color = dataLog.status === 'PASS' ? 'var(--success-color)' : 'var(--alert-color)';
        layoutCard.appendChild(performanceTelemetryBlock);

        processingTargetList.appendChild(layoutCard);
    });
}

function purgeStorageLogs() {
    if (confirm('Confirm complete purge of all local storage student databases?')) {
        localStorage.setItem('assessment_records', JSON.stringify([]));
        generateAdminMetricsView();
    }
}

function terminateSession() {
    runtimeActiveUser = null;
    document.getElementById('profile-registration-form').reset();
    document.getElementById('auth-form').reset();
    switchView('home-view');
}