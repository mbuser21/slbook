// =============================================================
//  Medical Appointment Booking — App Logic
//  React 18 · Babel standalone · No build step
// =============================================================

// ── Data ──────────────────────────────────────────────────────
//
//  Two-level hierarchy:  Location  ──▶  Institute
//
//  To add a NEW LOCATION in the future:
//    1. Add its key to LOCATIONS
//    2. Add its display label to LOCATION_META
//    3. Add its institute keys to LOCATION_INSTITUTES
//    4. Add each institute's entry to INSTITUTES
//
//  To add a NEW INSTITUTE to an existing location:
//    1. Add its key to the relevant LOCATION_INSTITUTES array
//    2. Add its entry to INSTITUTES
// =============================================================

const LOCATIONS = ['MB', 'Sylhet'];

const LOCATION_META = {
  MB:     { label: 'MB' },
  Sylhet: { label: 'SYL'      },
};

const LOCATION_INSTITUTES = {
  MB:     ['Modern', 'MC', 'Uttora', 'CD', 'Insania'],
  Sylhet: ['ASMS', 'ABC'],
};

// H = Hold, P = Priority — suffix stripped before display on output card
const SERIAL_NUMBERS = [3, 4, 5, 6, 7, 8, '11', '12', '13'];

// Google Apps Script endpoint for sheet logging
const SHEET_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzWs4ZUOv0Zq2dlRtvQN7T-6ZPOReybM2Ng4xk5gvht6z71XWTcvA3DwxqSV_YU9W_3/exec';

// ── Institute registry ────────────────────────────────────────
//  Each entry: { label, reception, image, doctors[] }

const INSTITUTES = {

  // ── Moulvibazar ──────────────────────────────────────────────

  Modern: {
    label:     'Modern',
    reception: '01741855980',
    image:     'md.png',
    doctors: [
      { name: '👨‍⚕️ পার্থ সারথী দাস',      id: 'partha_sarathi_das'  },
      { name: '👨‍⚕️ পদ্ম মোহন সিনহা',      id: 'padma_mohan_sinha'   },
      { name: '👨‍⚕️ রফিকুল ইসলাম হাজারী',  id: 'rafiqul_islam_hazari'},
      { name: '👨‍⚕️ মাহফুজ আহমেদ',          id: 'mahfuz_ahmed'        },
      { name: '👩‍⚕️ মৌমিতা জামান খান',      id: 'moumita_jaman_khan'  },
      { name: '👨‍⚕️ এখলাছ ভুঁইয়া',          id: 'ekhlas_bhuiyan'      },
      { name: '👨‍⚕️ শাহ দিদার ইমাম',        id: 'shah_didar_imam'     },
      { name: '👨‍⚕️ এনায়েত করিম',           id: 'enayet_karim'        },
      { name: '👨‍⚕️ সোহেল রানা',            id: 'sohel_rana'          },
      { name: '👨‍⚕️ ইফতেখারুল আলম',         id: 'iftekharul_alam'     },
      { name: '👩‍⚕️ রিদিতা রায় তুলি',      id: 'ridita_roy_tuli'     },
      { name: '👨‍⚕️ কাওছার আহমদ',           id: 'kawsar'              },
      { name: '👨‍⚕️ সালেহ আহমদ তাহলিল',    id: 'tohlil'              },
      { name: '👩‍⚕️ তাসফিয়া আহমেদ শর্মি',  id: 'sormi'               },
          { name: '👨‍⚕️ মোঃ রাশেদ মঞ্জুর',    id: 'rasehdm'              },
      { name: '👨‍⚕️ অধ্যাপক ডাঃ এ বি সিদ্দিক',    id: 'absiddique'              },
       { name: '👨‍⚕️ মাহমুদুল হাসান',    id: 'mahmudulhasan'              },
    ],
  },

  MC: {
    label:     'MC',
    reception: '01313-735555',
    image:     'mc.png',
    doctors: [
      { name: '👩‍⚕️ সাদিয়া খান',      id: 'sadia_khan'        },
      { name: '👨‍⚕️ শেখ মোঃ জাকারিয়া',       id: 'jakariya'         },
      { name: '👨‍⚕️ সোহান মাহমুদ',     id: 'sohan_mahmud'      },
      { name: '👨‍⚕️ মনোরঞ্জন সরকার',   id: 'monoranjon_sarkar' },
      { name: '👨‍⚕️ এ. কে. ফজলুল হক', id: 'fozlul_hok'        },
      { name: '👨‍⚕️ শুভ্র তুষার সিংহ', id: 'shuvrot'           },
       { name: '👨‍⚕️ রাজু চন্দ', id: 'rajuch'}, 
       { name: '👨‍⚕️ ডাঃ মোঃ নাছিম',     id: 'drnasim'      },
    ],
  },

  Uttora: {
    label:     'Uttora',
    reception: '01300-321343',
    image:     'ut.png',
    doctors: [
   
       { name: '👨‍⚕️ সাহেদ আহমেদ সুমন',          id: 'sam'         },
      { name: '👨‍⚕️ সাকির আহমদ শাহীন',          id: 'sakirsahin'  },
      { name: '👨‍⚕️ মোঃ ফয়সল আহমেদ',           id: 'mdfoysol'    },
      { name: '👨‍⚕️ সুদীপ্ত ধর শাওন',           id: 'sudiptosawn' },
      { name: '👨‍⚕️ রিয়াজুল জান্নাত মাসুম',     id: 'rjmasum'     },
      { name: '👨‍⚕️ মুরশিদুল ইসলাম (মোরশেদ)',     id: 'mrmurshid'     },
      { name: '👨‍⚕️ সনি কুমার সাহা',     id: 'sonykumar'     },
      { name: '👨‍⚕️ ডা. রাজবীর আহমদ',     id: 'rajbir'     },
      { name: '👨‍⚕️ ডাঃ সুব্রত কুমার রায়',     id: 'subrotokumarray'     },
      { name: '👩‍⚕️ রেজওয়ানা আফরিন রূপা',     id: 'rejwanarupa'     },
      { name: '👩‍⚕️ ডাঃ ফারহানা রব',     id: 'farhanarob'     },
    ],
  },

  CD: {
    label:     'CD',
    reception: '01334911120',
    image:     'cd.png',
    doctors: [
      
      { name: '👨‍⚕️ ডাঃ আকবর নিয়াজ মাহমুদ',           id: 'akborniyaz'       },
       { name: '👨‍⚕️ ডাঃ বিদ্রুম পুরকায়স্থ',           id: 'bidrum'       },
      { name: '👩‍⚕️ ডাঃ রোকশানা ওয়াহিদ রাহি',   id: 'rrahi'  },
       { name: '👩‍⚕️ ডাঃ রেহানা আক্তার ঝুমা',   id: 'juma'  },
       { name: '👨‍⚕️ চৌধুরী মোতাওয়াক্কিল বিল্লাহ', id: 'mbillah'},
       { name: '👨‍⚕️ হাবিবুর রহমান', id: 'habiburrahman'},
      { name: '👨‍⚕️ মৃনাল কান্তি সিনহা', id: 'mrinalkanti'},
  
  
    ],
  },

  // Placeholder entry — fill in reception, image, and doctors when available.
  Insania: {
    label:     'Insania',
    reception: '01344404441',
    image:     'insania.png',
    doctors: [
       { name: '👨‍⚕️ ডাঃ রাসমিনা আক্তার পলি', id: 'rasmina_poly' },
       { name: '👨‍⚕️ ডা. সৈয়দা শাহিনা সুলতানা', id: 'sahina_sultana' },
        { name: '👨‍⚕️ ডাঃ ওয়াসী দীন আহমেদ', id: 'wasidin'},
      { name: '👨‍⚕️ ডাঃ শাহ আশিকুর রহমান আশিক চৌধুরী', id: 'ashiqchy'},
      { name: '👨‍⚕️ ডাঃ মোঃ আরাফাত রহমান', id: 'arafatrahman'},
      { name: '👨‍⚕️ ডাঃ আসীফ দীন আহমেদ', id: 'asifdin'},
      { name: '👨‍⚕️ ডাঃ মুহাম্মদ আবু মহসীন', id: 'abumohsin'},
      { name: '👨‍⚕️ ডাঃ এম. এ. আহাদ', id: 'maahad'},
      { name: '👨‍⚕️ ডাঃ মোঃ সাইফুর রহমান', id: 'mdsaifur'},
      { name: '👨‍⚕️ ডাঃ সালসাবিল সুলতানা', id: 'salsabil' },
    ],
  },

  // ── Sylhet ───────────────────────────────────────────────────

  ASMS: {
    label:     'ASMS',
    reception: '01755421318',
    image:     'asms.png',                   // replace with actual image when available
    doctors: [
      { name: '👩‍⚕️ রীতা রায়',      id: 'rita_ray'        },
      { name: '👨‍⚕️ মোঃ খালেদুর রহমান চৌধুরী',       id: 'khaled_chy'         },
      { name: '👨‍⚕️ আব্দুল্লাহ জাকি বিন হোসেন',     id: 'jakibinhosen'      },
      { name: '👨‍⚕️ এ.কে.এম. সাবের আহমদ',     id: 'akmsaber'      },
      { name: '👨‍⚕️ আরিফ উদ্দীন আহমেদ',     id: 'arifuddin'      },
       { name: '👨‍⚕️ মেজর ডাঃ মোঃ সামিউশ শাহেদ',     id: 'samiushsahed'      },
      { name: '👩‍⚕️ ডা. পম্পি বৈদ্য',      id: 'pompi'},
       { name: '👨‍⚕️ ডাঃ মোঃ সালেহ মাহমুদ (আসাদ)',     id: 'saleahasad'      },
       { name: '👨‍⚕️ ডাঃ সাফিয়া রহমান',     id: 'safiyarahman'      },
      
    ],
  },

  ABC: {
    label:     'ABC',
    reception: '01334959811',
    image:     'abc.png',                   // replace with actual image when available
    doctors: [
      { name: '👩‍⚕️ পিয়া বিশ্বাস',      id: 'piyabiswas'        },
      { name: '👩‍⚕️ সায়েরা বেগম চৌধুরী',      id: 'sayerabegom'        },
      { name: '👨‍⚕️ সুবীর কুমার দাশ',       id: 'subirkumar'         },
      { name: '👨‍⚕️ এস. উত্তম কুমার',     id: 'suttomkumar'      },
      { name: '👩‍⚕️ প্রতিমা বালা দেবী',     id: 'protimabala'      },
      { name: '👨‍⚕️ সহকারী অধ্যাপক নাজমুল ইসলাম',       id: 'nazmulent'         },
      { name: '👨‍⚕️ ডাঃ মোহাম্মদ ফরিদুল হক',       id: 'foridulsarjon'         },
      { name: '👩‍⚕️ ডাঃ নাসুহা ফারুক চৌধুরী',      id: 'nasuhafaruk'        },
      { name: '👨‍⚕️ ডাঃ মোঃ মকবুল হোসেন',     id: 'mokbulhosen'      },
     
    ],
  },

};

// ── Helpers ───────────────────────────────────────────────────

/** Strip the " H" / " P" suffix from serial labels. e.g. "15 H" → "15" */
function cleanSerial(serial) {
  if (typeof serial === 'string') return serial.replace(/ [HP]$/, '');
  return serial;
}

/** Send appointment data to Google Sheets (fire-and-forget, no-cors). */
async function logToSheet({ phone, age, doctorName, institute, location }) {
  const body = new URLSearchParams({ phone, age, doctor: doctorName, institute, location });
  await fetch(SHEET_ENDPOINT, { method: 'POST', mode: 'no-cors', body });
}

// ── Component ─────────────────────────────────────────────────

const App = () => {

  // Two-level selection
  const [location,       setLocation]       = React.useState('MB');
  const [institute,      setInstitute]      = React.useState('Modern');

  // Form fields
  const [patientName,    setPatientName]    = React.useState('');
  const [patientAge,     setPatientAge]     = React.useState('');
  const [phoneNumber,    setPhoneNumber]    = React.useState('');
  const [selectedDoctor, setSelectedDoctor] = React.useState('');
  const [selectedSerial, setSelectedSerial] = React.useState(null);
  const [attendTime,     setAttendTime]     = React.useState('');
  const [selectedShift,  setSelectedShift]  = React.useState('');

  // UI feedback
  const [output,  setOutput]  = React.useState(null);   // { data } | { error }
  const [saving,  setSaving]  = React.useState(false);
  const [copyMsg, setCopyMsg] = React.useState('');

  // ── Tab change handlers ──────────────────────────────────────

  const handleLocationChange = (loc) => {
    const firstInst = LOCATION_INSTITUTES[loc][0];
    setLocation(loc);
    setInstitute(firstInst);
    setSelectedDoctor('');
    setSelectedSerial(null);  // Reset serial and time when changing location
    setAttendTime('');
    setSelectedShift('');
    setOutput(null);
  };

  const handleInstituteChange = (inst) => {
    setInstitute(inst);
    setSelectedDoctor('');
    setSelectedSerial(null);  // Reset serial and time when changing institute
    setAttendTime('');
    setSelectedShift('');
    setOutput(null);
  };

  // ── Form handlers ────────────────────────────────────────────

  const handleGenerate = async () => {
    const isModern = institute === 'Modern';
    
    // Different validation based on institute type
    if (isModern) {
      // Modern: only requires name, age, phone, doctor
      if (!patientName || !patientAge || !phoneNumber || !selectedDoctor) {
        setOutput({ error: 'Please fill in all required fields.' });
        return;
      }
    } else {
      // Other institutes: requires all fields including serial and attend time
      if (!patientName || !patientAge || !phoneNumber || !selectedDoctor || !selectedSerial || !attendTime) {
        setOutput({ error: 'Please fill in all required fields.' });
        return;
      }
    }

    const inst       = INSTITUTES[institute];
    const doctorName = inst.doctors.find(d => d.id === selectedDoctor)?.name ?? 'N/A';

    // Build output data - include serial and attendTime only if not Modern
    const outputData = {
      name: patientName,
      doctor: doctorName,
      phone: phoneNumber,
      age: patientAge,
    };

    if (!isModern) {
      outputData.serial = cleanSerial(selectedSerial);
      outputData.attendTime = attendTime;
    } else if (isModern && selectedShift) {
      outputData.shift = selectedShift;
    }

    setOutput({ data: outputData });

    try {
      setSaving(true);
      await logToSheet({ phone: phoneNumber, age: patientAge, doctorName, institute, location });
    } catch (err) {
      console.error('Sheet logging failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = () => {
    if (!output?.data) return;
    const { name, doctor, serial, attendTime, phone, shift, age } = output.data;
    
    // Build copy text dynamically based on available fields
    let text = `Name: ${name}\n\n${doctor}\n`;
    if (isABCInstitute) text += `Age: ${age} (Aprx)\n`;
    if (serial) text += `SL No: ${serial}\n`;
    if (attendTime) text += `🕝: ${attendTime} (Aprx)\n`;
    text += `📱: ${phone}`;
    if (isModernInstitute || isInsaniaInstitute) text += `\nRef By: SNJ`;
    if (shift) text += `\n${shift}`;

    const el = document.createElement('textarea');
    el.value = text;
    el.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(el);
    el.focus(); el.select();
    try   { document.execCommand('copy'); setCopyMsg('✓ Copied to clipboard!'); }
    catch { setCopyMsg('Copy failed — please copy manually.'); }
    document.body.removeChild(el);
    setTimeout(() => setCopyMsg(''), 3000);
  };

  const handleClear = () => {
    setPatientName(''); setPatientAge(''); setPhoneNumber('');
    setSelectedDoctor(''); setSelectedSerial(null); setAttendTime('');
    setSelectedShift('');
    setOutput(null); setCopyMsg('');
  };

  // ── Derived ──────────────────────────────────────────────────

  const currentInst   = INSTITUTES[institute];
  const instKeysInLoc = LOCATION_INSTITUTES[location];
  const isModernInstitute = institute === 'Modern';
  const isInsaniaInstitute = institute === 'Insania';
  const isABCInstitute    = institute === 'ABC';

  // ── Render ───────────────────────────────────────────────────

  return (
    <div className="card">

      {/* Header */}
      <h1 className="page-title">🏥 Medical Appointment</h1>

      {/* Location tabs — parent level */}
      <p className="tab-group-label">Location</p>
      <div className="tab-bar tab-bar--location">
        {LOCATIONS.map(loc => (
          <label key={loc} className={location === loc ? 'active' : ''}>
            <input type="radio" name="location" value={loc}
              checked={location === loc} onChange={() => handleLocationChange(loc)} />
            {LOCATION_META[loc].label}
          </label>
        ))}
      </div>

      {/* Institute tabs — child level */}
      <p className="tab-group-label">Institute</p>
      <div className="tab-bar tab-bar--institute">
        {instKeysInLoc.map(inst => (
          <label key={inst} className={institute === inst ? 'active' : ''}>
            <input type="radio" name="institute" value={inst}
              checked={institute === inst} onChange={() => handleInstituteChange(inst)} />
            {INSTITUTES[inst].label}
          </label>
        ))}
      </div>

      {/* Reception number */}
      <div className="reception-banner">
        {currentInst.label} Reception: {currentInst.reception}
      </div>

      {/* Hospital image */}
      <img src={currentInst.image} alt={`${currentInst.label} hospital`} className="hospital-img"
        onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x160/cccccc/555555?text=Image+Unavailable'; }} />

      {/* Form */}
      <div className="form-group">
        <input type="text"   placeholder="Patient Name"              value={patientName}  onChange={e => setPatientName(e.target.value)}  className="field" />
        <input type="number" placeholder="Patient Age"   min="0"     value={patientAge}   onChange={e => setPatientAge(e.target.value)}   className="field" />
        <input type="tel"    placeholder="Phone Number"              value={phoneNumber}  onChange={e => setPhoneNumber(e.target.value)}  className="field" />

        <select value={selectedDoctor} onChange={e => setSelectedDoctor(e.target.value)} className="field">
          <option value="" disabled>Select Doctor</option>
          {currentInst.doctors.map(doc => (
            <option key={doc.id} value={doc.id}>{doc.name}</option>
          ))}
        </select>

        {/* Shift Selection — ONLY for Modern institute (optional) */}
        {isModernInstitute && (
          <div>
            <p className="serial-label">Select Shift (Optional)</p>
            <div className="serial-grid">
              <button onClick={() => setSelectedShift('সকাল')}
                className={`serial-btn${selectedShift === 'সকাল' ? ' selected' : ''}`}>
                সকাল
              </button>
              <button onClick={() => setSelectedShift('বিকাল')}
                className={`serial-btn${selectedShift === 'বিকাল' ? ' selected' : ''}`}>
                বিকাল
              </button>
            </div>
          </div>
        )}

        {/* Serial Number — HIDDEN when Modern is selected */}
        {!isModernInstitute && (
          <div>
            <p className="serial-label">Select Serial Number</p>
            <div className="serial-grid">
              {SERIAL_NUMBERS.map(serial => (
                <button key={serial} onClick={() => setSelectedSerial(serial)}
                  className={`serial-btn${selectedSerial === serial ? ' selected' : ''}`}>
                  {serial}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Attend Time — HIDDEN when Modern is selected */}
        {!isModernInstitute && (
          <input type="text" placeholder="Attend Time (e.g. 10:30 AM)" value={attendTime}
            onChange={e => setAttendTime(e.target.value)} className="field" />
        )}
      </div>

      {/* Generate */}
      <button onClick={handleGenerate} className="btn-primary" disabled={saving}>
        {saving ? 'Saving…' : 'Generate Appointment'}
      </button>

      {/* Output */}
      {output && (
        <div className="output-card">
          <p className="output-title">Generated Output</p>
          {output.error ? (
            <div className="msg-error">{output.error}</div>
          ) : (
            <>
              <div className="output-body">
                <p>Name: <em>{output.data.name}</em></p>
                <p>{output.data.doctor}</p>
                {isABCInstitute && <p>Age: {output.data.age} (Aprx)</p>}
                {output.data.serial && <p>SL No: {output.data.serial}</p>}
                {output.data.attendTime && <p>🕝 {output.data.attendTime} (Aprx)</p>}
                <p>📱 {output.data.phone}</p>
                {(isModernInstitute || isInsaniaInstitute) && <p>Ref By: SNJ</p>}
                {output.data.shift && <p>{output.data.shift}</p>}
              </div>
              <div className="output-actions">
                <button onClick={handleCopy}  className="btn-secondary copy">Copy Output</button>
                <button onClick={handleClear} className="btn-secondary clear">Clear</button>
              </div>
              {copyMsg && <p className="msg-success">{copyMsg}</p>}
            </>
          )}
        </div>
      )}

    </div>
  );
};

// ── Mount ─────────────────────────────────────────────────────
ReactDOM.render(<App />, document.getElementById('root'));
