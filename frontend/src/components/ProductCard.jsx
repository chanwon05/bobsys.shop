import {useState} from "react";
import ProductPrices from "./ProductPrices";
import {imageSource} from "../services/api";
import {isSamplePage} from "../data/catalog";

function ProductCard({product}) {
  const sample = isSamplePage(product.pagePath || product.category?.pagePath);
  const [failedUrl, setFailedUrl] = useState(null);
  const [loadedImage, setLoadedImage] = useState(null);
  const compactBanner = (product.pagePath || product.category?.pagePath) === "/banner/samples";
  return (
    <article className={`ProductCard${sample ? "" : " ProductCard-priced"}`}>
      <div className="ProductCard-media">
        {product.imageUrl && failedUrl !== product.imageUrl ? (
          <img className="ProductCard-image" src={imageSource(product.imageUrl)} alt={product.name}
            style={compactBanner && loadedImage?.url === product.imageUrl ? {
              "--banner-sample-ratio": `${loadedImage.width} / ${loadedImage.height * 2 / 3}`,
            } : undefined}
            onLoad={compactBanner ? (event) => setLoadedImage({
              url: product.imageUrl,
              width: event.currentTarget.naturalWidth,
              height: event.currentTarget.naturalHeight,
            }) : undefined}
            loading="lazy" onError={() => setFailedUrl(product.imageUrl)} />
        ) : <div className="ProductCard-placeholder">이미지 준비 중</div>}
      </div>
      {!sample && <div className="ProductCard-body">
        <div className="ProductCard-heading">
          <h2>{product.name} <span className="ProductCard-quantity">· {product.quantity.toLocaleString("ko-KR")}장</span></h2>
        </div>
        {product.description && <p className="ProductCard-description">{product.description}</p>}
        <ProductPrices product={product} />
      </div>}
    </article>
  );
}

export default ProductCard;
