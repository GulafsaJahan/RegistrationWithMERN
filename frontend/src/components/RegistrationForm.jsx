import React, { useEffect, useState } from 'react';
import { fetchStates, fetchCities, submitUser } from '../api/userApi';

function RegistrationForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    gender: '',
    dob: '',
    email: '',
    phone: '',
    state: '',
    city: '',
    hobbies: [],
    photo: null,
    agree: false,
  });
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [errors, setErrors] = useState({});
  // const [tAndCEnabled, setTAndCEnabled] = useState(false);


  useEffect(() => {
  fetchStates()
    .then(res => {
      const statesData = res.data.states || [];
      setStates(statesData);
    })
    .catch(err => {
      console.error('Error fetching states:', err);
    });
}, []);

useEffect(() => {
  if (form.state) {
    fetchCities(form.state)
      .then(res => {
        const citiesData = res.data.cities || [];
        setCities(citiesData);
      })
      .catch(err => {
        console.error('Error fetching cities:', err);
        setCities([]);
      });
  } else {
    setCities([]);
    setForm(f => ({ ...f, city: '' }));
  }
}, [form.state]);

  // useEffect(() => {
  //   fetchStates()
  //     .then(res => {
  //       const statesData = res.data.states || res.data || [];
  //       setStates(statesData);
  //     })
  //     .catch(err => {
  //       console.error('Error fetching states:', err);
  //       setStates([]);
  //     });
  // }, []);

  // useEffect(() => {
  //   if (form.state) {
  //     fetchCities(form.state)
  //       .then(res => {
  //         const citiesData = res.data.cities || res.data || [];
  //         setCities(citiesData);
  //       })
  //       .catch(err => {
  //         console.error('Error fetching cities:', err);
  //         setCities([]);
  //       });
  //   } else {
  //     setCities([]);
  //     setForm(f => ({ ...f, city: '' }));
  //   }
  // }, [form.state]);

  const validate = () => {
    const e = {};
    if (!form.name) e.name = 'Required';
    else if (form.name.length > 25) e.name = 'Max 25 characters allowed';

    if (!form.gender) e.gender = 'Required';

    // DOB format dd/mm/yyyy validation
    if (!form.dob) e.dob = 'Required';
    else if (!/^(\d{2}\/\d{2}\/\d{4})$/.test(form.dob)) e.dob = 'Format dd/mm/yyyy';

    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email';

    if (!form.phone) e.phone = 'Phone number is required';

    if (!form.state) e.state = 'Select State';

    if (!form.city) e.city = 'Select City';

    if (!form.agree) e.agree = 'You must agree to Terms and Conditions';

    return e;
  };

  const onSubmit = async e => {
    e.preventDefault();
    const eObj = validate();
    setErrors(eObj);

    // if (Object.keys(eObj).length > 0) {
    //   setTAndCEnabled(false);
    //   return;
    // }

    // setTAndCEnabled(true);

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (k === 'hobbies') {
        v.forEach(h => fd.append('hobbies', h));
      } else if (k === 'photo' && v) {
        fd.append('photo', v);
      } else if (k !== 'agree') {
        fd.append(k, v);
      }
    });

    try {
      await submitUser(fd);
      onSuccess();
    } catch (err) {
      console.error('Submit error:', err);
      alert('Submission failed.');
    }
  };

  return (
    <form onSubmit={onSubmit} className="container mt-4" noValidate>
      <div className="mb-3">
        <input
          type="text"
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          maxLength={25}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Gender:</label>
        <div>
          {['Male', 'Female', 'Other'].map(g => (
            <div className="form-check form-check-inline" key={g}>
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                value={g}
                checked={form.gender === g}
                onChange={e => setForm({ ...form, gender: e.target.value })}
              />
              <label className="form-check-label">{g}</label>
            </div>
          ))}
        </div>
        {errors.gender && <div className="text-danger">{errors.gender}</div>}
      </div>

      <div className="mb-3">
        <input
          type="text"
          className={`form-control ${errors.dob ? 'is-invalid' : ''}`}
          placeholder="dd/mm/yyyy"
          value={form.dob}
          onChange={e => setForm({ ...form, dob: e.target.value })}
          maxLength={10}
        />
        {errors.dob && <div className="invalid-feedback">{errors.dob}</div>}
      </div>

      <div className="mb-3">
        <input
          type="email"
          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
      </div>

      <div className="mb-3">
        <input
          type="tel"
          className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
          placeholder="Phone"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
        {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
      </div>

      <div className="mb-3">
        <select
          className={`form-select ${errors.state ? 'is-invalid' : ''}`}
          value={form.state}
          onChange={e => setForm({ ...form, state: e.target.value })}
        >
          <option value="">Select state</option>
          {states.map(s => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.state && <div className="invalid-feedback">{errors.state}</div>}
      </div>

      <div className="mb-3">
        <select
          className={`form-select ${errors.city ? 'is-invalid' : ''}`}
          value={form.city}
          onChange={e => setForm({ ...form, city: e.target.value })}
          disabled={!form.state}
        >
          <option value="">Select city</option>
          {cities.map(c => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.city && <div className="invalid-feedback">{errors.city}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Hobbies:</label>
        <div>
          {['Chess', 'Cricket', 'Football', 'Hockey'].map(h => (
            <div className="form-check form-check-inline" key={h}>
              <input
                className="form-check-input"
                type="checkbox"
                value={h}
                checked={form.hobbies.includes(h)}
                onChange={() => {
                  const updated = form.hobbies.includes(h)
                    ? form.hobbies.filter(x => x !== h)
                    : [...form.hobbies, h];
                  setForm({ ...form, hobbies: updated });
                }}
              />
              <label className="form-check-label">{h}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-3">
        <input
          className="form-control"
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={e => setForm({ ...form, photo: e.target.files[0] })}
        />
      </div>

      <div className="form-check mb-3">
        <input
          className="form-check-input"
          type="checkbox"
          // disabled={!tAndCEnabled}
          checked={form.agree}
          onChange={e => setForm({ ...form, agree: e.target.checked })}
        />
        <label className="form-check-label">I agree to Terms and Conditions</label>
      </div>
      {errors.agree && <div className="text-danger mb-3">{errors.agree}</div>}

      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
}

export default RegistrationForm;
