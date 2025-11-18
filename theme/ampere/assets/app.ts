import { PatchService } from "../plunc.types";

const app = window.plunc.create("app");

type Properties = {
  text: {
    color: string;
    sizeInPx: number;
    weight: string;
  };
  coordinates: {
    top: number;
    left: number;
  };
};

type Layer = {
  type: "text";
  properties: Properties;
};

type AppComponentScope = {
  state: "empty" | "loading" | "active" | "error";
};
app.component("App", ($scope: AppComponentScope, $patch: PatchService) => {
  setTimeout(() => {
    console.log("App component initialized");
    $scope.state = "active";
    $patch();
  }, 500);
});
