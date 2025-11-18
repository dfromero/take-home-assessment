import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Web3 Ethereum API',
    version: '1.0.0',
    description: 'A comprehensive REST API for interacting with the Ethereum blockchain. This API provides endpoints for querying balances, blocks, transactions, gas prices, network information, and wallet operations.',
    contact: {
      name: 'API Support',
      email: 'support@example.com'
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT'
    }
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server'
    },
    {
      url: 'https://api.example.com',
      description: 'Production server'
    }
  ],
  tags: [
    {
      name: 'Health',
      description: 'Health check endpoints'
    },
    {
      name: 'Balance',
      description: 'Ethereum address balance operations'
    },
    {
      name: 'Block',
      description: 'Blockchain block information'
    },
    {
      name: 'Transaction',
      description: 'Transaction lookup and receipt operations'
    },
    {
      name: 'Gas',
      description: 'Gas price and estimation operations'
    },
    {
      name: 'Network',
      description: 'Network information and status'
    },
    {
      name: 'Wallet',
      description: 'Wallet operations and information'
    }
  ],
  components: {
    schemas: {
      Error: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: false
          },
          error: {
            type: 'object',
            properties: {
              message: {
                type: 'string',
                description: 'Error message'
              },
              code: {
                type: 'string',
                description: 'Error code'
              }
            }
          }
        }
      },
      HealthResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              status: {
                type: 'string',
                example: 'ok'
              },
              uptime: {
                type: 'number',
                description: 'Server uptime in seconds'
              },
              timestamp: {
                type: 'string',
                format: 'date-time'
              }
            }
          }
        }
      },
      BalanceResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              address: {
                type: 'string',
                example: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045'
              },
              balance: {
                type: 'string',
                description: 'Balance in ETH',
                example: '1.5'
              },
              balanceWei: {
                type: 'string',
                description: 'Balance in Wei',
                example: '1500000000000000000'
              },
              network: {
                type: 'string',
                example: 'mainnet'
              }
            }
          }
        }
      },
      BlockResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              number: {
                type: 'integer',
                example: 18000000
              },
              hash: {
                type: 'string',
                example: '0x...'
              },
              timestamp: {
                type: 'integer',
                description: 'Unix timestamp'
              },
              transactions: {
                type: 'integer',
                description: 'Number of transactions in block'
              },
              gasUsed: {
                type: 'string'
              },
              gasLimit: {
                type: 'string'
              },
              network: {
                type: 'string',
                example: 'mainnet'
              }
            }
          }
        }
      },
      TransactionResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              hash: {
                type: 'string',
                example: '0x...'
              },
              from: {
                type: 'string',
                example: '0x...'
              },
              to: {
                type: 'string',
                example: '0x...'
              },
              value: {
                type: 'string',
                description: 'Value in ETH'
              },
              valueWei: {
                type: 'string',
                description: 'Value in Wei'
              },
              blockNumber: {
                type: 'integer'
              },
              confirmations: {
                type: 'integer'
              },
              gasLimit: {
                type: 'string'
              },
              gasPrice: {
                type: 'string',
                nullable: true
              }
            }
          }
        }
      },
      TransactionReceiptResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              transactionHash: {
                type: 'string',
                example: '0x...'
              },
              blockNumber: {
                type: 'integer'
              },
              blockHash: {
                type: 'string'
              },
              from: {
                type: 'string'
              },
              to: {
                type: 'string',
                nullable: true
              },
              gasUsed: {
                type: 'string'
              },
              status: {
                type: 'integer',
                description: '1 for success, 0 for failure'
              },
              confirmations: {
                type: 'integer'
              }
            }
          }
        }
      },
      GasPriceResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              gasPrice: {
                type: 'string',
                nullable: true,
                description: 'Gas price in wei'
              },
              maxFeePerGas: {
                type: 'string',
                nullable: true,
                description: 'Max fee per gas (EIP-1559)'
              },
              maxPriorityFeePerGas: {
                type: 'string',
                nullable: true,
                description: 'Max priority fee per gas (EIP-1559)'
              },
              network: {
                type: 'string',
                example: 'mainnet'
              }
            }
          }
        }
      },
      GasEstimateResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              gasEstimate: {
                type: 'string',
                example: '21227'
              },
              gasEstimateHex: {
                type: 'string',
                example: '0x52eb'
              }
            }
          }
        }
      },
      NetworkInfoResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              chainId: {
                type: 'integer',
                example: 1
              },
              name: {
                type: 'string',
                example: 'homestead'
              },
              blockNumber: {
                type: 'integer'
              },
              blockTimestamp: {
                type: 'integer',
                description: 'Unix timestamp'
              },
              rpcUrl: {
                type: 'string'
              },
              network: {
                type: 'string',
                example: 'mainnet'
              }
            }
          }
        }
      },
      WalletInfoResponse: {
        type: 'object',
        properties: {
          success: {
            type: 'boolean',
            example: true
          },
          data: {
            type: 'object',
            properties: {
              address: {
                type: 'string',
                example: '0x...'
              },
              balance: {
                type: 'string',
                description: 'Balance in ETH'
              },
              transactionCount: {
                type: 'integer',
                description: 'Number of transactions sent from this address'
              },
              network: {
                type: 'string',
                example: 'mainnet'
              }
            }
          }
        }
      }
    }
  }
};

const options = {
  swaggerDefinition,
  // Path to the API routes and documentation
  apis: ['./routes/docs.js']
};

export const swaggerSpec = swaggerJSDoc(options);
