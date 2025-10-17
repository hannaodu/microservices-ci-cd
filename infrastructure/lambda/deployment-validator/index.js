const AWS = require("aws-sdk");
const ecs = new AWS.ECS();

exports.handler = async (event) => {
  const { cluster, service } = event.detail;

  try {
    // Check if deployment was successful
    const describeResponse = await ecs
      .describeServices({
        cluster: cluster,
        services: [service],
      })
      .promise();

    const serviceInfo = describeResponse.services[0];

    if (serviceInfo.runningCount === serviceInfo.desiredCount) {
      console.log(`Deployment successful for ${service}`);

      // Log cost data
      const deploymentCost = calculateDeploymentCost(serviceInfo);
      console.log(`Estimated deployment cost: $${deploymentCost}`);

      return {
        status: "SUCCESS",
        cost: deploymentCost,
        timestamp: new Date().toISOString(),
      };
    } else {
      throw new Error("Deployment failed - desired count not met");
    }
  } catch (error) {
    console.error("Deployment validation failed:", error);
    throw error;
  }
};

function calculateDeploymentCost(serviceInfo) {
  // Simple cost calculation based on task CPU/memory and runtime
  const cpu = serviceInfo.taskDefinition.cpu || 256;
  const memory = serviceInfo.taskDefinition.memory || 512;
  const taskCount = serviceInfo.desiredCount;

  // Example cost calculation (simplified)
  const hourlyCost = (cpu / 1024) * 0.04048 + (memory / 1024) * 0.004445;
  const deploymentCost = hourlyCost * taskCount * (5 / 60); // 5 minutes deployment

  return deploymentCost.toFixed(4);
}
