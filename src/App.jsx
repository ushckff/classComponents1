import React from "react";

class ProductList extends React.Component {
  state = { products: [], total: 0, page: 1 };

  componentDidMount() {
    this.loadPage(1);
  }

  loadPage = (page) => {
    fetch(`https://dummyjson.com/products?limit=12&skip=${(page - 1) * 12}`)
      .then((res) => res.json())
      .then((data) =>
        this.setState({ products: data.products, total: data.total, page }),
      );
  };

  render() {
    const { products, total, page } = this.state;
    const totalPages = Math.ceil(total / 12);

    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }

    return (
      <div>
        <h1>Каталог товаров</h1>
        <div>
          {products.map((p) => (
            <div key={p.id} onClick={() => this.props.onSelect(p.id)}>
              <img src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
              <p>${p.price}</p>
            </div>
          ))}
        </div>
        <div>
          {pages.map((n) => (
            <button
              key={n}
              disabled={n === page}
              onClick={() => this.loadPage(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    );
  }
}

class ProductDetail extends React.Component {
  state = { product: null };

  componentDidMount() {
    fetch(`https://dummyjson.com/products/${this.props.id}`)
      .then((res) => res.json())
      .then((product) => this.setState({ product }));
  }

  render() {
    const { product } = this.state;
    if (!product) return <p>Загрузка...</p>;

    return (
      <div>
        <button onClick={this.props.onBack}>← Назад</button>
        <img src={product.thumbnail} alt={product.title} />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>${product.price}</p>
        <p>Рейтинг: {product.rating}</p>
        <p>В наличии: {product.stock}</p>
      </div>
    );
  }
}

class App extends React.Component {
  state = { view: "list", productId: null };

  render() {
    return this.state.view === "list" ? (
      <ProductList
        onSelect={(id) => this.setState({ view: "detail", productId: id })}
      />
    ) : (
      <ProductDetail
        id={this.state.productId}
        onBack={() => this.setState({ view: "list" })}
      />
    );
  }
}

export default App;
