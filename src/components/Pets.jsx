import React, { Component } from "react";
import PetItem from "./PetItem";
import Spinner from "./Spinner";

export default class Pets extends Component {
  constructor(props) {
    super(props);

    this.state = {
      pets: [],
      page: 1,
      totalPages: 1,
      loading: false,
      error: null,
      search: "",
    };
  }

  componentDidMount() {
    this.updateSearchFromURL();
  }

  componentDidUpdate(prevProps, prevState) {
    // ✅ If page changed → fetch
    if (prevState.page !== this.state.page) {
      this.fetchPets();
    }

    // ✅ If forced type changed (Dogs ↔ Cats)
    if (prevProps.forcedType !== this.props.forcedType) {
      this.setState({ page: 1 }, this.fetchPets);
    }
  }

  // ✅ Extract search safely from URL (NO LOOP)
  updateSearchFromURL = () => {
    const params = new URLSearchParams(window.location.search);
    const searchQuery = params.get("search") || "";

    // Only update if search actually changed
    if (searchQuery !== this.state.search) {
      this.setState(
        {
          search: searchQuery,
          page: 1,
        },
        this.fetchPets
      );
    } else {
      this.fetchPets();
    }
  };

  fetchPets = async () => {
    const petsPerPage = this.props.pageSize || 8;
    const { page, search } = this.state;
    const type = this.props.forcedType || "";

    try {
      this.setState({ loading: true, error: null });

      const res = await fetch(
        `http://localhost:5000/api/pets?page=${page}&limit=${petsPerPage}&search=${search}&type=${type}`
      );

      const data = await res.json();

      this.setState({
        pets: data.pets,
        totalPages: data.totalPages,
        loading: false,
      });
    } catch (error) {
      this.setState({
        error: "Failed to load pets.",
        loading: false,
      });
    }
  };

  handlePrevClick = () => {
    this.setState((prev) => ({
      page: prev.page > 1 ? prev.page - 1 : prev.page,
    }));
  };

  handleNextClick = () => {
    this.setState((prev) => ({
      page:
        prev.page < this.state.totalPages
          ? prev.page + 1
          : prev.page,
    }));
  };

  render() {
    const { pets, page, totalPages, loading, error, search } = this.state;
    const { mode, forcedType } = this.props;

    if (loading) {
      return (
        <div
          className={`d-flex justify-content-center align-items-center vh-100 bg-${mode} text-${
            mode === "light" ? "dark" : "light"
          }`}
        >
          <Spinner />
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center mt-5 text-danger">
          {error}
        </div>
      );
    }

    return (
      <div
        className={`container my-4 bg-${mode} text-${
          mode === "light" ? "dark" : "light"
        }`}
      >
        <h2 className="text-center mb-4">
          E&S Pet Adoption – {forcedType ? forcedType + "s" : "All Pets"}
        </h2>

        {search && (
          <h5 className="text-center mb-3">
            Showing results for: "{search}"
          </h5>
        )}

        <div className="row">
          {pets.length === 0 ? (
            <h5 className="text-center">No pets found.</h5>
          ) : (
            pets.map((pet) => (
              <div className="col-md-3 mb-4" key={pet._id}>
                <PetItem
                  mode={mode}
                  url={pet.url}
                  title={pet.name}
                  type={pet.type}
                  age={pet.age}
                  gender={pet.gender}
                  status={pet.status}
                  petID={pet._id}
                />
              </div>
            ))
          )}
        </div>

        <div className="d-flex justify-content-center gap-3 mt-4">
          <button
            disabled={page === 1}
            className="btn btn-secondary"
            onClick={this.handlePrevClick}
          >
            ← Prev
          </button>

          <span className="align-self-center">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            className="btn btn-secondary"
            onClick={this.handleNextClick}
          >
            Next →
          </button>
        </div>
      </div>
    );
  }
}