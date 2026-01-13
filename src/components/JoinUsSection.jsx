import React from 'react';

function JoinUsSection() {
  return (
    <div className="container-fluid px-4 py-5" style={{ backgroundColor: '#275d78ff' }}>
      <div className="row align-items-center">
        {/* Text Section */}
        <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
          <h1 className="text-light">
            <span className="textSpan">J</span>oin us
          </h1>
          <div className="underLine"></div>
          <p className="pera">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita tempore
            adipisci est suscipit nobis error quod labore nemo voluptatem facilis.
            Iusto porro ipsum enim eos quisquam nobis tempora. Obcaecati, laudantium?
          </p>
        </div>

        {/* Form Section */}
        <div className="col-lg-6 col-md-12">
          <form className="form-group">
            <label htmlFor="email" className="form-label text-light">
              <h4>Email</h4>
            </label>
            <input type="email" id="email" className="form-control rounded-0" />

            <label htmlFor="password" className="form-label text-light mt-3">
              <h4>Password</h4>
            </label>
            <input type="password" id="password" className="form-control rounded-0" />

            <button className="btn btn-info px-4 py-2 rounded-0 mt-4" type="submit">
              Join
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default JoinUsSection;
