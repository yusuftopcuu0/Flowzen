import { Button, Result } from "antd";
import { Link } from "react-router-dom";

export const NotFoundPage = () => {
  return (
    <Result
      status="404"
      title="404"
      subTitle="Sayfa bulunamadi."
      extra={
        <Link to="/">
          <Button type="primary">Dashboard'a don</Button>
        </Link>
      }
    />
  );
};
