type Props = {
  children: React.ReactNode;
  modal: React.ReactNode;
};

const PrivateLayout = ({ children, modal }: Props) => {
  return (
    <>
      {children}
      {modal}
    </>
  );
};

export default PrivateLayout;
